// Header - Cabeçalho sticky com logo e carrinho
// Design: "Urgência Vibrante" - branco com sombra ao scroll

import { useState, useEffect } from "react";
import { ShoppingCart, Egg } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Link, useLocation } from "wouter";

interface HeaderProps {
  onCartClick: () => void;
}

export default function Header({ onCartClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 bg-white transition-shadow duration-300 ${
        scrolled ? "header-scrolled" : "border-b border-gray-100"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 bg-brand-gradient rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}>
                <Egg size={20} className="text-white" />
              </div>
              <div>
                <span className="font-black text-lg text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Egg<span style={{ color: 'oklch(0.38 0.18 295)' }}>Express</span>
                </span>
                <div className="text-xs text-gray-400 leading-none -mt-0.5">Delivery de Páscoa</div>
              </div>
            </div>
          </Link>

          {/* Nav links - desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <Link href="/">
              <span className={`hover:text-purple-700 transition-colors cursor-pointer ${location === '/' ? 'text-purple-700' : ''}`}>
                Produtos
              </span>
            </Link>
            <Link href="/avaliacoes">
              <span className={`hover:text-purple-700 transition-colors cursor-pointer ${location === '/avaliacoes' ? 'text-purple-700' : ''}`}>
                Avaliações
              </span>
            </Link>
          </nav>

          {/* Cart button */}
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-2 bg-purple-700 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-purple-800 transition-colors"
            style={{ backgroundColor: 'oklch(0.38 0.18 295)' }}
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">Carrinho</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-black rounded-full flex items-center justify-center animate-bounce-in">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
