"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useEditMode } from './EditModeProvider';
import { savePageContent } from '@/app/actions/content';
import { Check, X, Edit3, Loader2 } from 'lucide-react';

interface EditableProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  multiline?: boolean;
}

export default function Editable({ id, children, className = "", multiline = false }: EditableProps) {
  const { isEditMode, pageContent, updateContentLocal } = useEditMode();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Extract text from children
  const getRawText = (): string => {
    if (typeof children === 'string') return children;
    if (typeof children === 'number') return String(children);
    
    // Fallback if children is an array or element
    let text = "";
    React.Children.forEach(children, child => {
      if (typeof child === 'string' || typeof child === 'number') {
        text += child;
      }
    });
    return text || "";
  };

  const defaultText = getRawText();
  const savedValue = pageContent[id];
  const displayText = savedValue !== undefined ? savedValue : defaultText;

  useEffect(() => {
    setValue(displayText);
  }, [displayText]);

  // Click outside to cancel editing
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsEditing(false);
      }
    }
    if (isEditing) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEditing]);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (value === displayText) {
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    try {
      await savePageContent(id, value);
      updateContentLocal(id, value);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save content", error);
      alert("Lỗi khi lưu nội dung: " + error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setValue(displayText);
    setIsEditing(false);
  };

  if (!isEditMode) {
    return <span className={className}>{displayText}</span>;
  }

  if (isEditing) {
    return (
      <div 
        ref={containerRef} 
        onClick={(e) => e.stopPropagation()} 
        className="inline-block relative w-full group/edit border border-brand-accent/50 p-2 bg-slate-50 rounded-xl z-20"
      >
        <form onSubmit={handleSave} className="flex flex-col gap-2 w-full">
          {multiline ? (
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              rows={4}
              className="w-full bg-white !bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 !text-slate-900 font-medium focus:outline-none focus:border-brand-accent resize-y"
              style={{ color: '#0f172a', backgroundColor: '#ffffff' }}
              onKeyDown={(e) => e.stopPropagation()}
              onKeyUp={(e) => e.stopPropagation()}
              autoFocus
            />
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full bg-white !bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 !text-slate-900 font-bold focus:outline-none focus:border-brand-accent"
              style={{ color: '#0f172a', backgroundColor: '#ffffff' }}
              onKeyDown={(e) => e.stopPropagation()}
              onKeyUp={(e) => e.stopPropagation()}
              autoFocus
            />
          )}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="p-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-600 transition-colors"
            >
              <X size={12} />
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="p-1 rounded bg-brand-accent hover:bg-brand-accent-dark text-brand-primary transition-colors flex items-center justify-center min-w-[20px]"
            >
              {isSaving ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <span
      onClick={(e) => {
        if (isEditMode) {
          e.stopPropagation();
          e.preventDefault();
        }
        setIsEditing(true);
      }}
      className={`${className} cursor-pointer border border-dashed border-brand-accent/30 hover:border-brand-accent bg-brand-accent/5 p-1 rounded transition-all duration-200 relative group/hover inline-flex items-center gap-1.5`}
      title="Click to edit"
    >
      {displayText || <span className="text-slate-300 italic">Empty text</span>}
      <Edit3 size={10} className="opacity-40 group-hover/hover:opacity-100 text-brand-accent transition-opacity flex-shrink-0" />
    </span>
  );
}
