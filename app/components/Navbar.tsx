'use client';

import { useState } from 'react';
import { Music, Menu, X, ChevronDown, LogOut, User } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  activePage: string;
  setPage: (page: string) => void;
}

export default function Navbar({ activePage, setPage }: NavbarProps) {
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isConverterDropdownOpen, setConverterDropdownOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setPage('home');
    setUserMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { 
      id: 'converter', 
      label: 'Konverter',
      dropdown: [
        { id: 'balok-to-angka', label: 'Balok → Angka' },
        { id: 'angka-to-balok', label: 'Angka → Balok' },
        { id: 'editor', label: 'Editor Notasi' },
      ]
    },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Kontak' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-slate-200/50 shadow-sm shadow-slate-200/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setPage('home')}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 group-hover:shadow-indigo-500/50 transition-all duration-300">
              <Music size={22} fill="currentColor" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight">
                Notasi.AI
              </h1>
              <p className="text-[10px] text-indigo-600 font-bold tracking-widest uppercase opacity-80">Music Converter</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                {item.dropdown ? (
                  <div
                    onMouseEnter={() => setConverterDropdownOpen(true)}
                    onMouseLeave={() => setConverterDropdownOpen(false)}
                  >
                    <button
                      className={`text-sm font-medium transition-colors flex items-center gap-1 py-2 ${
                        ['balok-to-angka', 'angka-to-balok', 'editor', 'converter'].includes(activePage) 
                          ? 'text-indigo-600' 
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                      <ChevronDown size={14} className={`transition-transform ${isConverterDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isConverterDropdownOpen && (
                      <div className="absolute top-full left-0 pt-2">
                        <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-2 min-w-[180px]">
                          {item.dropdown.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => { setPage(subItem.id); setConverterDropdownOpen(false); }}
                              className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${
                                activePage === subItem.id ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600'
                              }`}
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => setPage(item.id)}
                    className={`text-sm font-medium transition-colors ${
                      activePage === item.id ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isLoading ? (
              <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse" />
            ) : isAuthenticated && user ? (
              <div 
                className="relative"
                onMouseEnter={() => setUserMenuOpen(true)}
                onMouseLeave={() => setUserMenuOpen(false)}
              >
                <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                    {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">
                    {user.name || user.email.split('@')[0]}
                  </span>
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute top-full right-0 pt-2">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-2 min-w-[180px]">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-medium text-slate-900">{user.name || 'User'}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => { setPage('dashboard'); setUserMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <User size={16} />
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut size={16} />
                        Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setPage('login')}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 py-2"
                >
                  Masuk
                </button>
                <Button 
                  variant="dark" 
                  className="!py-2.5 !px-5 !text-sm"
                  onClick={() => setPage('register')}
                >
                  Daftar Gratis
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 p-4 flex flex-col gap-2 shadow-xl">
          {navItems.map((item) => (
            <div key={item.id}>
              {item.dropdown ? (
                <>
                  <div className="p-2 text-slate-400 text-sm font-medium">{item.label}</div>
                  {item.dropdown.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => { setPage(subItem.id); setMobileMenuOpen(false); }}
                      className={`w-full text-left p-2 pl-4 rounded-lg text-sm ${
                        activePage === subItem.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'
                      }`}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </>
              ) : (
                <button
                  onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
                  className={`w-full text-left p-2 rounded-lg ${
                    activePage === item.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
          <div className="pt-4 mt-2 border-t border-slate-100 space-y-2">
            {isAuthenticated && user ? (
              <>
                <div className="px-2 py-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                    {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{user.name || 'User'}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>
                <button 
                  onClick={() => { setPage('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full p-2 text-slate-600 text-left flex items-center gap-2"
                >
                  <User size={16} />
                  Dashboard
                </button>
                <button 
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="w-full p-2 text-red-600 text-left flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Keluar
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => { setPage('login'); setMobileMenuOpen(false); }}
                  className="w-full p-2 text-slate-600 text-left"
                >
                  Masuk
                </button>
                <Button 
                  className="w-full"
                  onClick={() => { setPage('register'); setMobileMenuOpen(false); }}
                >
                  Daftar Gratis
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
