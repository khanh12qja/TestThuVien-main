"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getPageContent, savePageContent } from '@/app/actions/content';
import { logout } from '@/app/actions/auth';
import { Edit3, Check, Loader2, LogOut, LayoutGrid, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

interface EditModeContextType {
  isAdmin: boolean;
  isEditMode: boolean;
  setEditMode: (val: boolean) => void;
  pageContent: Record<string, string>;
  updateContentLocal: (key: string, value: string) => void;
}

const EditModeContext = createContext<EditModeContextType>({
  isAdmin: false,
  isEditMode: false,
  setEditMode: () => {},
  pageContent: {},
  updateContentLocal: () => {},
});

export const useEditMode = () => useContext(EditModeContext);

export default function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setEditMode] = useState(false);
  const [pageContent, setPageContent] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Check auth status & load page content
  useEffect(() => {
    async function init() {
      try {
        const authRes = await fetch('/api/auth/status');
        const authData = await authRes.json();
        setIsAdmin(authData.isAdmin);

        // Load page content
        const content = await getPageContent();
        setPageContent(content);
      } catch (error) {
        console.error("Failed to initialize edit mode provider", error);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, []);

  const updateContentLocal = (key: string, value: string) => {
    setPageContent(prev => ({ ...prev, [key]: value }));
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      window.location.href = '/admin/login';
    }
  };

  return (
    <EditModeContext.Provider value={{ isAdmin, isEditMode, setEditMode, pageContent, updateContentLocal }}>
      {children}

      {/* Floating Admin Panel Bar */}
      {isAdmin && !isLoading && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] animate-bounce-short">
          <div className="backdrop-blur-md bg-brand-primary/95 text-white border border-brand-accent/20 px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-6 min-w-[320px] justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">ADMIN MODE</span>
            </div>

            <div className="h-4 w-[1px] bg-white/20"></div>

            {/* Toggle Edit Mode */}
            <button
              onClick={() => setEditMode(!isEditMode)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                isEditMode
                  ? "bg-brand-accent text-brand-primary shadow-lg scale-105"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {isEditMode ? (
                <>
                  <Eye size={12} /> View Mode
                </>
              ) : (
                <>
                  <Edit3 size={12} /> Edit Mode
                </>
              )}
            </button>

            <div className="h-4 w-[1px] bg-white/20"></div>

            {/* Links */}
            <div className="flex items-center gap-4">
              <Link 
                href="/admin" 
                className="text-[9px] font-black uppercase tracking-widest text-slate-300 hover:text-brand-accent transition-colors flex items-center gap-1.5"
                title="Go to Dashboard"
              >
                <LayoutGrid size={12} /> Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="text-[9px] font-black uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors flex items-center gap-1.5"
                title="Log Out"
              >
                <LogOut size={12} /> Out
              </button>
            </div>
          </div>
        </div>
      )}
    </EditModeContext.Provider>
  );
}
