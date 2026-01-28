import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ language, onLanguageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getContent = () => {
    const content = {
      ko: {
        menuItems: [
          { label: '홈', href: '#' },
          { label: '서비스', href: '#services' },
          { label: '회사 소개', href: '#about' },
          { label: '기능', href: '#features' },
          { label: '사례', href: '#cases' },
          { label: '문의', href: '#contact' },
        ],
        buttons: { inquiry: '상담 문의', trial: '무료 체험' },
      },
      en: {
        menuItems: [
          { label: 'Home', href: '#' },
          { label: 'Services', href: '#services' },
          { label: 'About', href: '#about' },
          { label: 'Features', href: '#features' },
          { label: 'Cases', href: '#cases' },
          { label: 'Contact', href: '#contact' },
        ],
        buttons: { inquiry: 'Contact Us', trial: 'Free Trial' },
      },
      ja: {
        menuItems: [
          { label: 'ホーム', href: '#' },
          { label: 'サービス', href: '#services' },
          { label: '会社概要', href: '#about' },
          { label: '機能', href: '#features' },
          { label: '事例', href: '#cases' },
          { label: 'お問い合わせ', href: '#contact' },
        ],
        buttons: { inquiry: 'お問い合わせ', trial: '無料体験' },
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();
  const languages = [
    { code: 'ko', label: '한국어', flag: '🇰🇷' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-soft'
          : 'bg-white/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 group"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-lg">DS</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-primary">
                DataSpider
              </span>
              <span className="text-xl font-light text-gray-500 ml-1">
                Servista
              </span>
            </div>
          </motion.a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-1">
            {currentContent.menuItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative px-4 py-2 text-gray-700 hover:text-primary transition-colors font-medium text-sm group"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Language Dropdown */}
            <div className="relative">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
              >
                <Globe size={16} className="text-gray-500" />
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">{currentLang.flag} {language.toUpperCase()}</span>
                <ChevronDown size={14} className={`text-gray-500 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </motion.button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-all ${
                          language === lang.code
                            ? 'bg-primary/5 text-primary'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="font-medium">{lang.label}</span>
                        {language === lang.code && (
                          <motion.div
                            layoutId="activeLang"
                            className="ml-auto w-1.5 h-1.5 rounded-full bg-accent"
                          />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Buttons - Desktop */}
            <div className="hidden md:flex items-center space-x-3">
              <motion.a
                href="tel:+8212345678"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-primary transition-colors"
              >
                <Phone size={16} />
                <span className="text-sm font-medium">1234-5678</span>
              </motion.a>
              <motion.a
                href="#contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-accent rounded-lg hover:bg-accent-600 transition-all duration-300 shadow-sm hover:shadow-orange"
              >
                {currentContent.buttons.trial}
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={22} className="text-gray-700" /> : <Menu size={22} className="text-gray-700" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-white"
            >
              <div className="py-4 space-y-1 border-t border-gray-100">
                {currentContent.menuItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="block px-4 py-3 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}

                {/* Mobile Language Selector */}
                <div className="pt-4 pb-2 px-4 border-t border-gray-100 mt-4">
                  <div className="flex space-x-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setIsMenuOpen(false);
                        }}
                        className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                          language === lang.code
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile CTA Buttons */}
                <div className="pt-4 px-4 space-y-3">
                  <a
                    href="#contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full px-4 py-3 text-center text-white bg-accent rounded-lg font-semibold hover:bg-accent-600 transition-all"
                  >
                    {currentContent.buttons.trial}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
