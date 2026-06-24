"use server";
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (username === "admin" && password === "luxglass2024") {
    (await cookies()).set("admin_session", "true", {
      httpOnly: true,
      secure: false, // Cho phép chạy trên HTTP mạng nội bộ (không có SSL)
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });
    return { success: true };
  }
  
  return { success: false, message: "Sai tài khoản hoặc mật khẩu" };
}

export async function logout() {
  (await cookies()).delete("admin_session");
  redirect("/admin/login");
}

export async function checkAuth() {
  const session = (await cookies()).get("admin_session");
  return !!session;
}
