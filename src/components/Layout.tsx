import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Главная', path: '/' },
    { name: 'Услуги', path: '/services' },
    { name: 'Портфолио', path: '/portfolio' },
    { name: 'Цены', path: '/prices' },
    { name: 'Блог', path: '/blog' },
    { name: 'Отзывы', path: '/reviews' },
    { name: 'О нас', path: '/about' },
    { name: 'Контакты', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className={cn("text-2xl font-bold tracking-tighter", scrolled ? "text-blue-600" : "text-white")}>
              REMONT<span className="text-orange-500">PRO</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-orange-500",
                  scrolled ? "text-gray-700" : "text-white",
                  location.pathname === link.path && "text-orange-500"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+79991234567"
              className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors"
            >
              Вызвать замерщика
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn("p-2 rounded-md", scrolled ? "text-gray-700" : "text-white")}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <a
                  href="tel:+79991234567"
                  className="block w-full text-center bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold"
                >
                  +7 (999) 123-45-67
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-bold tracking-tighter text-white">
                REMONT<span className="text-orange-500">PRO</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Профессиональный ремонт квартир и офисов в Москве и области. Более 10 лет опыта, гарантия 3 года и фиксированная смета.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Send size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Услуги</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services/kosmeticheskiy" className="hover:text-orange-500 transition-colors">Косметический ремонт</Link></li>
              <li><Link to="/services/kapitalniy" className="hover:text-orange-500 transition-colors">Капитальный ремонт</Link></li>
              <li><Link to="/services/dizaynerskiy" className="hover:text-orange-500 transition-colors">Дизайнерский ремонт</Link></li>
              <li><Link to="/services/chernovoy" className="hover:text-orange-500 transition-colors">Черновая отделка</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Компания</h3>
            <ul className="space-y-3 text-sm">
          <li><Link to="/about" className="hover:text-orange-500 transition-colors">О компании</Link></li>
          <li><Link to="/portfolio" className="hover:text-orange-500 transition-colors">Наши работы</Link></li>
          <li><Link to="/reviews" className="hover:text-orange-500 transition-colors">Отзывы</Link></li>
          <li><Link to="/blog" className="hover:text-orange-500 transition-colors">Блог</Link></li>
          <li><Link to="/prices" className="hover:text-orange-500 transition-colors">Цены</Link></li>
          <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Контакты</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Контакты</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-500 shrink-0" />
                <span>г. Москва, ул. Строителей, д. 25, офис 402</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-500 shrink-0" />
                <a href="tel:+79991234567" className="hover:text-white">+7 (999) 123-45-67</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-500 shrink-0" />
                <a href="mailto:info@remontpro.ru" className="hover:text-white">info@remontpro.ru</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 RemontPro. Все права защищены.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white">Публичная оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
