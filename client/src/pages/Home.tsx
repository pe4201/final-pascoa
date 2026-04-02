// Home - Página principal do EggExpress
// Design: "Urgência Vibrante" - hero impactante, produtos, avaliações, urgência

import { useState, useEffect } from "react";
import { Star, Truck, Clock, Shield, ChevronRight, Egg } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import RatingWidget from "@/components/RatingWidget";
import { PRODUCTS } from "@/lib/data";
import { Link } from "wouter";

// Countdown timer hook
function useCountdown(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev > 0 ? prev - 1 : initialSeconds);
    }, 1000);
    return () => clearInterval(interval);
  }, [initialSeconds]);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return { h, m, s };
}

export default function Home() {
  const countdown = useCountdown(4 * 3600 + 23 * 60 + 47); // ~4h23m47s

  const scrollToProducts = () => {
    document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663496816527/GuzJe4whho87M3p3rZXxEz/hero-banner-nHL5vYMb77YfeqNM6WCHMd.webp)`
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-hero-overlay" />

        {/* Content */}
        <div className="container relative z-10 py-16">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-3 py-1.5 rounded-full text-sm font-black mb-4 animate-bounce-in">
              <span>🐣</span>
              <span>PÁSCOA 2025 — ENTREGA EM 30 MIN</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ovos de Páscoa
              <br />
              <span className="text-yellow-300">Premium</span> na
              <br />
              sua porta!
            </h1>

            {/* Subheadline */}
            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Chocolate artesanal de qualidade, entregue em até 30 minutos.
              Frete grátis acima de R$ 35!
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-white font-black text-lg">4.9/5</span>
              <span className="text-white/70 text-sm">— 487 clientes satisfeitos</span>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={scrollToProducts}
                className="font-black text-lg px-8 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform"
                style={{ background: 'linear-gradient(135deg, oklch(0.82 0.18 85), oklch(0.72 0.18 75))', color: '#1a0a00' }}
              >
                VER OVOS DISPONÍVEIS →
              </Button>
              <Link href="/avaliacoes">
                <Button
                  variant="outline"
                  className="font-bold text-base px-6 py-6 rounded-xl border-white/40 text-white hover:bg-white/10 bg-transparent"
                >
                  Ver Avaliações
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-6">
              {[
                { icon: <Shield size={14} />, text: "Compra Segura" },
                { icon: <Truck size={14} />, text: "Frete Grátis +R$35" },
                { icon: <Clock size={14} />, text: "Entrega 30 min" },
              ].map(badge => (
                <div key={badge.text} className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {badge.icon}
                  {badge.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COUNTDOWN URGENCY SECTION */}
      <section className="bg-red-600 text-white py-4">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <span className="font-bold text-sm">🔥 OFERTA ESPECIAL DE PÁSCOA — TERMINA EM:</span>
            <div className="flex items-center gap-2 font-black text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <div className="bg-red-800 rounded-lg px-3 py-1 min-w-[2.5rem] text-center">
                {String(countdown.h).padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="bg-red-800 rounded-lg px-3 py-1 min-w-[2.5rem] text-center">
                {String(countdown.m).padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="bg-red-800 rounded-lg px-3 py-1 min-w-[2.5rem] text-center">
                {String(countdown.s).padStart(2, '0')}
              </div>
            </div>
            <span className="text-sm text-red-200">Desconto de até 20% OFF!</span>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="produtos" className="py-16 bg-gray-50">
        <div className="container">
          {/* Section header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold mb-3">
              <Egg size={14} />
              <span>NOSSOS OVOS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Escolha seu Ovo de Páscoa
            </h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">
              Chocolate premium, entrega rápida e avaliação 4.9/5. Escolha o sabor perfeito!
            </p>
          </div>

          {/* Products grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY SECTION */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663496816527/GuzJe4whho87M3p3rZXxEz/delivery-fast-TLBx8JHFjTBysYCvSNrsnJ.webp"
                alt="Entrega rápida EggExpress"
                className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 md:right-8 bg-green-500 text-white rounded-2xl p-4 shadow-xl text-center">
                <div className="text-2xl font-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>30</div>
                <div className="text-xs font-bold">MINUTOS</div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                <Truck size={14} />
                <span>ENTREGA EXPRESSA</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Entregamos em até
                <br />
                <span style={{ color: 'oklch(0.38 0.18 295)' }}>30 minutos!</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Nossos entregadores estão sempre prontos para levar seu ovo de Páscoa com segurança e rapidez. Garantia de entrega ou devolvemos seu dinheiro!
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { value: "98%", label: "Entregas no prazo" },
                  { value: "500+", label: "Clientes felizes" },
                  { value: "4.9★", label: "Avaliação média" },
                ].map(stat => (
                  <div key={stat.label} className="text-center bg-gray-50 rounded-xl p-3">
                    <div className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif', color: 'oklch(0.38 0.18 295)' }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Recent deliveries */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                  ⏱️ Últimos pedidos entregues:
                </p>
                {[
                  { name: "João", time: "28 minutos", stars: 5 },
                  { name: "Ana", time: "25 minutos", stars: 5 },
                  { name: "Carlos", time: "30 minutos", stars: 5 },
                ].map(d => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-semibold">{d.name}</span>
                    <span className="text-gray-500">{d.time}</span>
                    <div className="flex">
                      {[...Array(d.stars)].map((_, i) => (
                        <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold mb-3">
              <Star size={14} className="fill-amber-500" />
              <span>AVALIAÇÕES REAIS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              O que nossos clientes dizem
            </h2>
          </div>

          {/* Rating widget */}
          <div className="max-w-lg mx-auto mb-8">
            <RatingWidget />
          </div>

          {/* Reviews carousel */}
          <ReviewsCarousel />

          {/* CTA */}
          <div className="text-center mt-8">
            <Link href="/avaliacoes">
              <Button
                variant="outline"
                className="font-bold border-2 px-6 py-3 rounded-xl hover:bg-purple-50"
                style={{ borderColor: 'oklch(0.38 0.18 295)', color: 'oklch(0.38 0.18 295)' }}
              >
                Ver Todas as Avaliações <ChevronRight size={16} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-16 bg-brand-gradient text-white" style={{ background: 'linear-gradient(135deg, oklch(0.28 0.2 295) 0%, oklch(0.38 0.18 295) 100%)' }}>
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            🎯 Nossa Meta: Manter 4.9 Estrelas!
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Como conseguimos: entrega em 30 min, chocolate 100% premium, suporte 24/7 no WhatsApp e garantia de satisfação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToProducts}
              className="font-black text-lg px-8 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg, oklch(0.82 0.18 85), oklch(0.72 0.18 75))', color: '#1a0a00' }}
            >
              PEDIR AGORA →
            </Button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="font-bold text-base px-6 py-6 rounded-xl border-white/40 text-white hover:bg-white/10 bg-transparent"
              >
                💬 Falar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'oklch(0.38 0.18 295)' }}>
                <Egg size={16} className="text-white" />
              </div>
              <span className="font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>EggExpress</span>
            </div>
            <p className="text-sm text-center">
              © 2025 EggExpress — Delivery de Ovos de Páscoa. Todos os direitos reservados.
            </p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">Termos</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="https://wa.me/5511999999999" className="hover:text-white transition-colors">Suporte</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
