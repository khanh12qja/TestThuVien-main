import AdminDashboard from '@/components/AdminDashboard';
import { getDashboardStats, getProducts, getArticles, getLeads, getProjects, getHomeLayout, getAttributePresets, getCategories, getCategoryStories } from '@/app/actions/admin';
import { getPageContent } from '@/app/actions/content';
import { checkAuth } from '@/app/actions/auth';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Hệ thống Quản trị | LUXGLASS HOME',
  description: 'Quản lý nội dung LUXGLASS HOME',
};

export default async function AdminPage() {
  // 1. Kiểm tra quyền truy cập
  const isAuthenticated = await checkAuth();
  if (!isAuthenticated) {
    redirect('/admin/login');
  }

  // 2. Lấy dữ liệu thật từ SQLite & Files
  const [stats, products, articles, leads, projects, layout, attributePresets, categories, categoryStories, pageContent] = await Promise.all([
    getDashboardStats(),
    getProducts(),
    getArticles(),
    getLeads(),
    getProjects(),
    getHomeLayout(),
    getAttributePresets(),
    getCategories(),
    getCategoryStories(),
    getPageContent()
  ]);

  return (
    <AdminDashboard 
      stats={stats}
      initialProducts={products}
      initialArticles={articles}
      initialProjects={projects}
      initialLeads={leads}
      initialLayout={layout}
      initialAttributePresets={attributePresets}
      initialCategories={categories}
      initialCategoryStories={categoryStories}
      initialPageContent={pageContent}
    />
  );
}
