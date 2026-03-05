'use client';

import { motion } from 'framer-motion';
import { MenuIcon, SearchIcon, UserIcon } from './Icons';

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
  subtitle?: string;
}

export default function Header({ onMenuClick, title = 'Dashboard', subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200">
      <div className="flex items-center justify-between px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
        {/* Left side */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg sm:rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all flex-shrink-0"
          >
            <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <div className="min-w-0">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-base sm:text-xl lg:text-2xl font-bold text-slate-900 truncate"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-xs sm:text-sm text-slate-500 truncate hidden xs:block"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
          {/* Mobile Search Button */}
          <button className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all">
            <SearchIcon className="w-5 h-5" />
          </button>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-2.5 bg-slate-100 rounded-xl border border-transparent focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-lg focus-within:shadow-blue-500/10 transition-all">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar documentos..."
              className="bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 w-32 lg:w-48"
            />
            <kbd className="hidden lg:inline-flex items-center px-2 py-0.5 text-xs text-slate-400 bg-slate-200 rounded font-mono">
              ⌘K
            </kbd>
          </div>

          {/* Notifications */}
          <button className="relative p-2 sm:p-2.5 rounded-lg sm:rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
            <span className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-slate-200">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-slate-900">Admin User</p>
              <p className="text-xs text-slate-500">admin@empresa.com</p>
            </div>
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 transition-transform hover:scale-105">
              <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
