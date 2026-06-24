"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

// Hàm xử lý lưu file
async function saveFile(file: any) {
  if (!file || typeof file === "string" || !file.size || file.size === 0 || typeof file.arrayBuffer !== "function") return null;
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const fileName = `${Date.now()}-${file.name.replaceAll(" ", "-")}`;
  const uploadDir = path.join(process.cwd(), "public/uploads/products");
  
  // Tự động tạo thư mục nếu chưa có
  await fs.mkdir(uploadDir, { recursive: true });
  
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);
  return `/uploads/products/${fileName}`;
}

// Lấy sản phẩm chi tiết
export async function getProductById(id: number) {
  return await prisma.product.findUnique({
    where: { id },
    include: { leads: true }
  });
}

// Thống kê Dashboard
export async function getDashboardStats() {
  const [productCount, leadCount, articleCount] = await Promise.all([
    prisma.product.count(),
    prisma.lead.count(),
    prisma.article.count()
  ]);
  return { productCount, leadCount, articleCount };
}

// Quản lý Sản phẩm
export async function getProducts() {
  return await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function addProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const specs = formData.get("specs") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;

  const mainImageFile = formData.get("image") as File;
  const image = await saveFile(mainImageFile);

  const galleryFiles = formData.getAll("gallery") as File[];
  const galleryPaths = await Promise.all(galleryFiles.map(file => saveFile(file)));
  const gallery = galleryPaths.filter(Boolean);

  const brand = formData.get("brand") as string;
  const dimensions = formData.get("dimensions") as string;
  const material = formData.get("material") as string;
  
  // Custom classification attributes
  const customAttributesJson = formData.get("customAttributesJson") as string;
  let attributes: any[] = [];
  if (customAttributesJson) {
    try {
      const rawAttrs = JSON.parse(customAttributesJson);
      attributes = rawAttrs.map((attr: any) => {
        const name = attr.name?.trim() || "";
        const type = attr.type || "text";
        if (type === "color") {
          const options = (attr.optionsRaw || "").split(",").map((item: string) => {
            const parts = item.split(":");
            const optName = parts[0]?.trim() || "";
            const hex = parts[1]?.trim() || "#ffffff";
            return { name: optName, hex };
          }).filter((c: any) => c.name);
          return { name, type, options };
        } else {
          const options = (attr.optionsRaw || "").split(",").map((t: string) => t.trim()).filter(Boolean);
          return { name, type, options };
        }
      }).filter((attr: any) => attr.name);
    } catch (e) {
      console.error("Error parsing custom attributes in addProduct:", e);
    }
  } else {
    // Default fallback attributes if empty
    attributes = [
      {
        name: "Độ dày mặt kính",
        type: "text",
        options: ["8mm", "10mm", "12mm", "15mm"]
      },
      {
        name: "Màu sắc phôi kính",
        type: "color",
        options: [
          { name: "Siêu trong (Ultra-Clear)", hex: "#ffffff" },
          { name: "Màu trà (Bronze)", hex: "#8B5A2B" },
          { name: "Xám khói (Euro Grey)", hex: "#555555" },
          { name: "Kính Cyan Logo", hex: "#00C2E0" }
        ]
      }
    ];
  }
  
  const details = JSON.stringify({ 
    brand, 
    dimensions, 
    material, 
    gallery, 
    warranty: "10 năm", 
    origin: "Việt Nam",
    attributes
  });

  await prisma.product.create({
    data: { name, category, specs, description, price, details, image }
  });

  revalidatePath("/admin");
  revalidatePath("/san-pham");
  revalidatePath("/");
}

export async function updateProduct(formData: FormData) {
  try {
    console.log("updateProduct Server Action called");
    const id = parseInt(formData.get("id") as string);
    if (isNaN(id)) {
      throw new Error(`Invalid or missing product ID: ${formData.get("id")}`);
    }
    const name = formData.get("name") as string;
    const category = formData.get("category") as string;
    const specs = formData.get("specs") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;

    console.log("Product metadata parsed:", { id, name, category, specs, price });

    const mainImageFile = formData.get("image") as File;
    let imageUpdate = {};
    if (mainImageFile && mainImageFile.size > 0 && typeof mainImageFile.arrayBuffer === "function") {
      const imagePath = await saveFile(mainImageFile);
      imageUpdate = { image: imagePath };
      console.log("Main image updated:", imagePath);
    }

    const existingGalleryJson = formData.get("existingGalleryJson") as string;
    let existingGallery: string[] = [];
    if (existingGalleryJson) {
      try {
        existingGallery = JSON.parse(existingGalleryJson);
      } catch (e) {
        console.error("Error parsing existingGalleryJson:", e);
      }
    }
    console.log("Existing gallery images to keep:", existingGallery);

    const galleryFiles = formData.getAll("gallery") as File[];
    const hasNewGallery = galleryFiles.some(f => f && f.size > 0 && typeof f.arrayBuffer === "function");
    
    let finalGallery: string[] = [...existingGallery];
    if (hasNewGallery) {
      const newGalleryPaths = await Promise.all(galleryFiles.map(file => saveFile(file)));
      const newGallery = newGalleryPaths.filter(Boolean) as string[];
      finalGallery = [...finalGallery, ...newGallery];
      console.log("New gallery files uploaded:", newGallery);
    }
    console.log("Final merged gallery images:", finalGallery);

    let detailsUpdate = {};
    const brand = formData.get("brand") as string;
    const dimensions = formData.get("dimensions") as string;
    const material = formData.get("material") as string;

    // Custom classification attributes
    const customAttributesJson = formData.get("customAttributesJson") as string;
    let attributes: any[] = [];
    if (customAttributesJson) {
      try {
        const rawAttrs = JSON.parse(customAttributesJson);
        attributes = rawAttrs.map((attr: any) => {
          const name = attr.name?.trim() || "";
          const type = attr.type || "text";
          if (type === "color") {
            const options = (attr.optionsRaw || "").split(",").map((item: string) => {
              const parts = item.split(":");
              const optName = parts[0]?.trim() || "";
              const hex = parts[1]?.trim() || "#ffffff";
              return { name: optName, hex };
            }).filter((c: any) => c.name);
            return { name, type, options };
          } else {
            const options = (attr.optionsRaw || "").split(",").map((t: string) => t.trim()).filter(Boolean);
            return { name, type, options };
          }
        }).filter((attr: any) => attr.name);
      } catch (e) {
        console.error("Error parsing custom attributes in updateProduct:", e);
      }
    }

    const oldProduct = await prisma.product.findUnique({ where: { id } });
    const oldDetails = oldProduct?.details ? JSON.parse(oldProduct.details) : {};
    
    const updatedDetails = {
      ...oldDetails,
      brand,
      dimensions,
      material,
      gallery: finalGallery,
      warranty: oldDetails.warranty || "10 năm",
      origin: oldDetails.origin || "Việt Nam"
    };
    
    if (customAttributesJson) {
      updatedDetails.attributes = attributes;
    }

    detailsUpdate = {
      details: JSON.stringify(updatedDetails)
    };
    console.log("Final merged product details updated in DB:", updatedDetails);

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: { name, category, specs, description, price, ...imageUpdate, ...detailsUpdate }
    });

    console.log("Product successfully updated in DB:", updatedProduct.id);

    revalidatePath("/admin");
    revalidatePath("/san-pham");
    revalidatePath(`/san-pham/${id}`);
    revalidatePath(`/san-pham/${id}`, "page");
    revalidatePath("/san-pham/[id]", "page");
    revalidatePath("/");
  } catch (error: any) {
    console.error("CRITICAL ERROR IN updateProduct SERVER ACTION:", error);
    throw error;
  }
}

export async function deleteProduct(id: number) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/san-pham");
  revalidatePath(`/san-pham/${id}`);
  revalidatePath(`/san-pham/${id}`, "page");
  revalidatePath("/san-pham/[id]", "page");
  revalidatePath("/");
}

// Articles & Leads
export async function getArticles() {
  return await prisma.article.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function addArticle(formData: FormData) {
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const readTime = formData.get("readTime") as string || "5 phút";
  const subtitle = formData.get("subtitle") as string;
  const summary = formData.get("summary") as string;
  const contentInput = formData.get("content") as string;
  const dropCap = formData.get("dropCap") as string || (title ? title[0] : "K");
  const quote = formData.get("quote") as string;

  const contentArray = contentInput ? contentInput.split("\n").filter(Boolean) : [];
  const content = JSON.stringify(contentArray);

  const mainImageFile = formData.get("image") as File;
  const image = await saveFile(mainImageFile);

  const recName = formData.get("recommendedProductName") as string;
  const recSpecs = formData.get("recommendedProductSpecs") as string;
  const recImageFile = formData.get("recommendedProductImage") as File;
  const recImagePath = await saveFile(recImageFile);

  const recommendedProduct = JSON.stringify({
    name: recName || "",
    specs: recSpecs || "",
    image: recImagePath || ""
  });

  await prisma.article.create({
    data: {
      title,
      category,
      readTime,
      subtitle,
      summary,
      content,
      dropCap,
      quote,
      recommendedProduct,
      image
    }
  });

  revalidatePath("/admin");
  revalidatePath("/tin-tuc");
}

export async function updateArticle(formData: FormData) {
  const id = parseInt(formData.get("id") as string);
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const readTime = formData.get("readTime") as string || "5 phút";
  const subtitle = formData.get("subtitle") as string;
  const summary = formData.get("summary") as string;
  const contentInput = formData.get("content") as string;
  const dropCap = formData.get("dropCap") as string || (title ? title[0] : "K");
  const quote = formData.get("quote") as string;

  const contentArray = contentInput ? contentInput.split("\n").filter(Boolean) : [];
  const content = JSON.stringify(contentArray);

  const mainImageFile = formData.get("image") as File;
  let imageUpdate = {};
  if (mainImageFile && mainImageFile.size > 0) {
    const imagePath = await saveFile(mainImageFile);
    imageUpdate = { image: imagePath };
  }

  const recName = formData.get("recommendedProductName") as string;
  const recSpecs = formData.get("recommendedProductSpecs") as string;
  const recImageFile = formData.get("recommendedProductImage") as File;
  let recImageUpdate = {};
  if (recImageFile && recImageFile.size > 0) {
    const recImagePath = await saveFile(recImageFile);
    recImageUpdate = { image: recImagePath };
  }

  // Tải lại bài viết cũ để kết thừa ảnh sản phẩm cũ nếu không tải mới
  const oldArticle = await prisma.article.findUnique({ where: { id } });
  const oldRec = oldArticle?.recommendedProduct ? JSON.parse(oldArticle.recommendedProduct) : {};

  const recommendedProduct = JSON.stringify({
    name: recName || oldRec.name || "",
    specs: recSpecs || oldRec.specs || "",
    image: recImageUpdate ? (recImageUpdate as any).image || oldRec.image || "" : oldRec.image || ""
  });

  await prisma.article.update({
    where: { id },
    data: {
      title,
      category,
      readTime,
      subtitle,
      summary,
      content,
      dropCap,
      quote,
      recommendedProduct,
      ...imageUpdate
    }
  });

  revalidatePath("/admin");
  revalidatePath("/tin-tuc");
}

export async function deleteArticle(id: number) {
  await prisma.article.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/tin-tuc");
}

// Projects Management CRUD
export async function getProjects() {
  return await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function getProjectById(id: number) {
  return await prisma.project.findUnique({ where: { id } });
}

export async function addProject(formData: FormData) {
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const client = formData.get("client") as string;
  const location = formData.get("location") as string;
  const year = formData.get("year") as string;
  const specs = formData.get("specs") as string;
  const description = formData.get("description") as string;

  const mainImageFile = formData.get("image") as File;
  const image = await saveFile(mainImageFile) || "";

  const beforeImageFile = formData.get("beforeImage") as File;
  const beforeImage = await saveFile(beforeImageFile);

  const afterImageFile = formData.get("afterImage") as File;
  const afterImage = await saveFile(afterImageFile);

  const galleryFiles = formData.getAll("gallery") as File[];
  const galleryPaths = await Promise.all(galleryFiles.map(file => saveFile(file)));
  const gallery = JSON.stringify(galleryPaths.filter(Boolean));

  await prisma.project.create({
    data: {
      title,
      category,
      client,
      location,
      year,
      specs,
      description,
      image,
      beforeImage,
      afterImage,
      gallery
    }
  });

  revalidatePath("/admin");
  revalidatePath("/du-an");
  revalidatePath("/");
}

export async function updateProject(formData: FormData) {
  const id = parseInt(formData.get("id") as string);
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const client = formData.get("client") as string;
  const location = formData.get("location") as string;
  const year = formData.get("year") as string;
  const specs = formData.get("specs") as string;
  const description = formData.get("description") as string;

  const mainImageFile = formData.get("image") as File;
  let imageUpdate = {};
  if (mainImageFile && mainImageFile.size > 0) {
    const imagePath = await saveFile(mainImageFile);
    imageUpdate = { image: imagePath };
  }

  const beforeImageFile = formData.get("beforeImage") as File;
  let beforeUpdate = {};
  if (beforeImageFile && beforeImageFile.size > 0) {
    const beforePath = await saveFile(beforeImageFile);
    beforeUpdate = { beforeImage: beforePath };
  }

  const afterImageFile = formData.get("afterImage") as File;
  let afterUpdate = {};
  if (afterImageFile && afterImageFile.size > 0) {
    const afterPath = await saveFile(afterImageFile);
    afterUpdate = { afterImage: afterPath };
  }

  const galleryFiles = formData.getAll("gallery") as File[];
  const hasNewGallery = galleryFiles.some(f => f.size > 0);
  let galleryUpdate = {};

  if (hasNewGallery) {
    const galleryPaths = await Promise.all(galleryFiles.map(file => saveFile(file)));
    galleryUpdate = {
      gallery: JSON.stringify(galleryPaths.filter(Boolean))
    };
  }

  await prisma.project.update({
    where: { id },
    data: {
      title,
      category,
      client,
      location,
      year,
      specs,
      description,
      ...imageUpdate,
      ...beforeUpdate,
      ...afterUpdate,
      ...galleryUpdate
    }
  });

  revalidatePath("/admin");
  revalidatePath("/du-an");
  revalidatePath("/");
}

export async function deleteProject(id: number) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/du-an");
  revalidatePath("/");
}

export async function getLeads() {
  return await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function addLead(formData: FormData) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const projectType = formData.get("projectType") as string;
  const productId = formData.get("productId") ? parseInt(formData.get("productId") as string) : null;
  await prisma.lead.create({ data: { name, phone, projectType, productId } });
  revalidatePath("/admin");
}

export async function getHomeLayout() {
  const layoutPath = path.join(process.cwd(), "src/data/layout.json");
  try {
    const data = await fs.readFile(layoutPath, "utf-8");
    return JSON.parse(data) as string[];
  } catch (error) {
    return ["hero", "before-after", "workflow", "products", "services", "news", "contact"];
  }
}

export async function saveHomeLayout(layout: string[]) {
  const layoutPath = path.join(process.cwd(), "src/data/layout.json");
  await fs.mkdir(path.dirname(layoutPath), { recursive: true });
  await fs.writeFile(layoutPath, JSON.stringify(layout), "utf-8");
  revalidatePath("/");
}


export async function getAttributePresets() {
  const presetsPath = path.join(process.cwd(), "src/data/attribute-presets.json");
  try {
    const data = await fs.readFile(presetsPath, "utf-8");
    return JSON.parse(data) as any[];
  } catch (error) {
    const defaultPresets = [
      { name: "Độ dày mặt kính", type: "text", optionsRaw: "8mm, 10mm, 12mm, 15mm" },
      { name: "Màu sắc phôi kính", type: "color", optionsRaw: "Siêu trong (Ultra-Clear):#ffffff, Màu trà (Bronze):#8B5A2B, Xám khói (Euro Grey):#555555, Kính Cyan Logo:#00C2E0" },
      { name: "Vật liệu khung", type: "text", optionsRaw: "Inox 304 mạ PVD, Hợp kim nhôm Anode, Gỗ sồi tự nhiên" },
      { name: "Thời hạn bảo hành", type: "text", optionsRaw: "5 năm, 10 năm" }
    ];
    return defaultPresets;
  }
}

export async function saveAttributePresets(presets: any[]) {
  const presetsPath = path.join(process.cwd(), "src/data/attribute-presets.json");
  await fs.mkdir(path.dirname(presetsPath), { recursive: true });
  await fs.writeFile(presetsPath, JSON.stringify(presets), "utf-8");
  revalidatePath("/admin");
}


export async function getCategories() {
  const categoriesPath = path.join(process.cwd(), "src/data/categories.json");
  try {
    const data = await fs.readFile(categoriesPath, "utf-8");
    return JSON.parse(data) as string[];
  } catch (error) {
    return ["Kính & Gương", "Nội thất", "Vật liệu thô"];
  }
}

export async function saveCategories(categories: string[]) {
  const categoriesPath = path.join(process.cwd(), "src/data/categories.json");
  await fs.mkdir(path.dirname(categoriesPath), { recursive: true });
  await fs.writeFile(categoriesPath, JSON.stringify(categories), "utf-8");
  revalidatePath("/admin");
  revalidatePath("/san-pham");
  revalidatePath("/");
}

export async function getCategoryStories() {
  const storiesPath = path.join(process.cwd(), "src/data/category-stories.json");
  try {
    const data = await fs.readFile(storiesPath, "utf-8");
    return JSON.parse(data) as Record<string, any>;
  } catch (error) {
    return {
      "Kính & Gương": {
        tag: "GLASS ENGINEERING",
        title: "Kỹ nghệ gương kính nghệ thuật đỉnh cao",
        story: "Dòng gương kính nghệ thuật của LUXGLASS đại diện cho đỉnh cao chế tác vật liệu phẳng đương đại. Phôi gương Bỉ AGC nhập khẩu được tráng bạc 8 lớp tinh khiết mang lại chiều sâu phản chiếu chân thực, sâu thẳm và chống ẩm mốc vượt trội theo thời gian trong mọi môi trường.",
        highlights: [
          { title: "Phôi gương AGC Bỉ 8 lớp", desc: "Tráng bạc 8 lớp tinh khiết không chứa đồng, cho độ phản chiếu chân thực 100%, chống ố mốc và méo hình tuyệt đối." },
          { title: "Công nghệ mài vát CNC nghệ thuật", desc: "Các đường mài quả trám, mài vát tay bởi nghệ nhân tạo ra hiệu ứng lăng kính khúc xạ ánh sáng vô cùng lộng lẫy và huyền ảo." },
          { title: "Giải pháp lắp đặt tiệm cận 0mm", desc: "Sử dụng keo kết cấu chuyên dụng Dow Corning nhập khẩu Mỹ kết hợp máy cân bằng laser CNC đảm bảo độ phẳng và an toàn vĩnh viễn." }
        ]
      },
      "Nội thất": {
        tag: "FURNITURE ARCHITECTURE",
        title: "Ngôn ngữ thiết kế & kỹ nghệ chế tác",
        story: "Mỗi sản phẩm nội thất từ LUXGLASS HOME không chỉ là vật dụng trưng bày, mà là một thực thể nghệ thuật sống động trong không gian của bạn. Được may đo riêng biệt để tôn vinh cá tính gia chủ, sản phẩm là sự kết tinh giữa công nghệ cơ khí CNC chính xác và bàn tay tài hoa của những nghệ nhân giàu kinh nghiệm.",
        highlights: [
          { title: "Chế tác thủ công độc bản", desc: "Từng đường vân gỗ, góc mài kính đều được hoàn thiện thủ công tỉ mỉ, đảm bảo mỗi sản phẩm bàn giao là một phiên bản độc nhất vô nhị." },
          { title: "Vật liệu tuyển chọn thượng hạng", desc: "Sử dụng gỗ tự nhiên nhập khẩu, kính siêu trong cường lực và inox mạ titan PVD cao cấp nhất, mang lại độ bền bỉ vĩnh cửu cùng thời gian." },
          { title: "Tối ưu hóa công năng nghệ thuật", desc: "Thiết kế bất đối xứng mỏng nhẹ giúp giải phóng không gian, tối ưu hóa luồng đi của ánh sáng tự nhiên và nâng tầm sự sang trọng." }
        ]
      },
      "Vật liệu thô": {
        tag: "RAW MATERIALS",
        title: "Vật liệu thô cao cấp chính hãng",
        story: "Nguồn nguyên vật liệu phôi thô tuyển chọn nghiêm ngặt từ các tập đoàn hàng đầu thế giới như AGC, Saint-Gobain, Pilkington. Đảm bảo phôi kính đạt độ truyền sáng tối đa, không lẫn bọt khí và tạp chất, đáp ứng tiêu chuẩn gia công cường lực tôi nhiệt khắc nghiệt nhất.",
        highlights: [
          { title: "Độ thuần khiết 99.9%", desc: "Phôi kính siêu trong không chứa sắt tạp chất, loại bỏ hoàn toàn ánh xanh rìa kính truyền thống." },
          { title: "Đạt chuẩn an toàn quốc tế", desc: "Khả năng chịu nhiệt độ chênh lệch lên tới 250 độ C và chịu va đập cơ học cấp độ cao." },
          { title: "Đầy đủ chứng chỉ CO/CQ", desc: "Bảo chứng nguồn gốc xuất xứ rõ ràng và các thông số kỹ thuật được kiểm định chặt chẽ." }
        ]
      }
    };
  }
}

export async function saveCategoryStories(stories: Record<string, any>) {
  const storiesPath = path.join(process.cwd(), "src/data/category-stories.json");
  await fs.mkdir(path.dirname(storiesPath), { recursive: true });
  await fs.writeFile(storiesPath, JSON.stringify(stories, null, 2), "utf-8");
  revalidatePath("/admin");
  revalidatePath("/san-pham");
  revalidatePath("/");
}
