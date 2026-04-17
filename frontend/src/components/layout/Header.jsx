import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    // Cleanup on unmount
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const toggleLang = () => {
    const newLang = i18n.language === 'uk' ? 'en' : 'uk';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lng', newLang);
  };

  return (
    <>
      <div className="header">
        <Link to="/" className="logo-area" onClick={() => setIsMenuOpen(false)}>
          <div className="logo-icon">P2P</div>
          <div>
            <div className="logo-text">Рівний-рівному</div>
            <div className="logo-sub">ЗОБА · Закарпатська обл.</div>
          </div>
        </Link>
        <nav className="nav">
          <Link to="/about">Про нас</Link>
          <Link to="/programs">Програми</Link>
          <Link to="/news">Новини</Link>
          <Link to="/gallery">Галерея</Link>
          <Link to="/contact">Контакти</Link>
        </nav>
        <div className="header-actions">
          <button className="lang-btn" onClick={toggleLang}>
            🇺🇦 {i18n.language.toUpperCase()} / {i18n.language === 'uk' ? 'EN' : 'UK'}
          </button>
          
          <a href="http://127.0.0.1:8000/admin/" target="_blank" rel="noopener noreferrer" className="admin-btn primary">
            Вхід в адмін панель
          </a>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="mobile-menu-btn" onClick={() => setIsMenuOpen(true)}>
          <Menu className="h-7 w-7 text-p2p-blue" />
        </div>
      </div>

      {/* Mobile Menu Overlay with smooth backdrop */}
      <div className={`fixed inset-0 z-[100] flex transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
          onClick={() => setIsMenuOpen(false)}
        ></div>
        
        {/* Sidebar */}
        <div className={`relative w-[85%] max-w-sm bg-white h-full shadow-2xl flex flex-col p-6 ml-auto transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="logo-area" onClick={() => setIsMenuOpen(false)}>
              <div className="logo-icon">P2P</div>
              <div>
                <div className="logo-text">Рівний-рівному</div>
              </div>
            </Link>
            <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-p2p-blue p-2">
              <X className="h-7 w-7" />
            </button>
          </div>
          
          <div className="flex flex-col space-y-2 flex-grow overflow-y-auto">
            <Link to="/" className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Головна</Link>
            <Link to="/about" className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Про нас</Link>
            <Link to="/programs" className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Програми</Link>
            <Link to="/news" className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Новини</Link>
            <Link to="/gallery" className="text-lg font-medium text-gray-800 py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Галерея</Link>
            <Link to="/contact" className="text-lg font-medium text-gray-800 py-3 border-gray-100" onClick={() => setIsMenuOpen(false)}>Контакти</Link>
          </div>

          <div className="mt-auto pt-6 flex flex-col space-y-4">
             <button className="lang-btn justify-center w-full py-3" onClick={toggleLang}>
              🇺🇦 {i18n.language.toUpperCase()} / {i18n.language === 'uk' ? 'EN' : 'UK'}
            </button>
            <a 
              href="http://127.0.0.1:8000/admin/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="admin-btn primary text-center justify-center py-4 text-base"
              onClick={() => setIsMenuOpen(false)}
            >
              Вхід в адмін панель
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
