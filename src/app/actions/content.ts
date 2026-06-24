"use server";
import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { checkAuth } from "./auth";

const contentFilePath = path.join(process.cwd(), "src/data/page-content.json");

export async function getPageContent() {
  try {
    const data = await fs.readFile(contentFilePath, "utf-8");
    return JSON.parse(data) as Record<string, string>;
  } catch (error) {
    return {} as Record<string, string>;
  }
}

export async function savePageContent(key: string, value: string) {
  const isAdmin = await checkAuth();
  if (!isAdmin) throw new Error("Unauthorized");

  let content: Record<string, string> = {};
  try {
    const data = await fs.readFile(contentFilePath, "utf-8");
    content = JSON.parse(data);
  } catch (e) {
    // File doesn't exist yet
  }

  content[key] = value;

  await fs.mkdir(path.dirname(contentFilePath), { recursive: true });
  await fs.writeFile(contentFilePath, JSON.stringify(content, null, 2), "utf-8");

  // Revalidate public pages
  revalidatePath("/");
  revalidatePath("/gioi-thieu");
  revalidatePath("/dich-vu");
  revalidatePath("/du-an");
  revalidatePath("/tin-tuc");
  revalidatePath("/lien-he");
  revalidatePath("/san-pham");
}

export async function savePageImage(key: string, formData: FormData) {
  const isAdmin = await checkAuth();
  if (!isAdmin) throw new Error("Unauthorized");

  const file = formData.get("image") as File;
  if (!file || file.size === 0) return null;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const fileName = `${Date.now()}-${file.name.replaceAll(" ", "-")}`;
  const uploadDir = path.join(process.cwd(), "public/uploads/pages");
  
  await fs.mkdir(uploadDir, { recursive: true });
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);
  
  const imagePath = `/uploads/pages/${fileName}`;

  let content: Record<string, string> = {};
  try {
    const data = await fs.readFile(contentFilePath, "utf-8");
    content = JSON.parse(data);
  } catch (e) {}

  content[key] = imagePath;
  await fs.writeFile(contentFilePath, JSON.stringify(content, null, 2), "utf-8");

  revalidatePath("/");
  revalidatePath("/gioi-thieu");
  revalidatePath("/dich-vu");
  revalidatePath("/du-an");
  revalidatePath("/tin-tuc");
  revalidatePath("/lien-he");
  
  return imagePath;
}
