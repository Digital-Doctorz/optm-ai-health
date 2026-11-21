import React from 'react';
import { useLanguage } from '@/components/hooks/useLanguage';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LanguageSelector() {
  const { language, setLanguage, availableLanguages } = useLanguage();

  const currentLanguage = availableLanguages.find(lang => lang.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all duration-300 border border-slate-200 hover:border-green-500 group"
          aria-label={`Change language: ${currentLanguage?.nativeName || 'English'}`}
        >
          <Globe className="w-3.5 h-3.5 text-green-600 group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">
            {currentLanguage?.nativeName || 'English'}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="bottom" sideOffset={8} className="w-48 z-[200]">
        {availableLanguages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`cursor-pointer ${
              language === lang.code
                ? 'bg-green-50 text-green-700 font-semibold'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex flex-col">
              <span className="font-medium">{lang.nativeName}</span>
              <span className="text-xs text-gray-500">{lang.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}