// Reviews - Página completa de avaliações
// Design: "Urgência Vibrante" - filtros, galeria, top avaliadores

import { useState } from "react";
import { Star, CheckCircle, Filter, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import RatingWidget from "@/components/RatingWidget";
import { REVIEWS } from "@/lib/data";
import { useLocation } from "wouter";

const AVATAR_COLORS = [
  "bg-purple-500", "bg-blue-500", "bg-green-500", "bg-amber-500",
  "bg-red-500", "bg-pink-500", "bg-indigo-500", "bg-teal-500"
];

const TOP_REVIEWERS = [
  { name: "Ana S.", count: 12, rating: 5 },
  { name: "Carlos M.", count: 8, rating: 5 },
  { name: "Maria P.", count: 6, rating: 5 },
];

export default function Reviews() {
  const [, navigate] = useLocation();
  const [filterStars, setFilterStars] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'best'>('recent');

  const filteredReviews = REVIEWS
    .filter(r => filterStars === null || r.rating === filterStars)
    .sort((a, b) => sortBy === 'best' ? b.rating - a.rating : 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container max-w-3xl">
        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors font-semibold text-sm"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-2">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={28} className="fill-amber-400 text-amber-400" />
            ))}
          </div>
          <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            4.9/5 — Ovos de Páscoa Mais Bem Avaliados
          </h1>
          <p className="text-gray-500 mt-2">487 avaliações verificadas de clientes reais</p>
        </div>

        {/* Rating widget */}
        <div className="mb-6">
          <RatingWidget />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <Filter size={14} />
              Filtrar:
            </div>
            <button
              onClick={() => setFilterStars(null)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                filterStars === null
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={filterStars === null ? { backgroundColor: 'oklch(0.38 0.18 295)' } : {}}
            >
              Todas (487)
            </button>
            <button
              onClick={() => setFilterStars(5)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                filterStars === 5
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={filterStars === 5 ? { backgroundColor: 'oklch(0.38 0.18 295)' } : {}}
            >
              ⭐ 5 estrelas (415)
            </button>
            <button
              onClick={() => setFilterStars(4)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                filterStars === 4
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={filterStars === 4 ? { backgroundColor: 'oklch(0.38 0.18 295)' } : {}}
            >
              ⭐ 4 estrelas (58)
            </button>

            <div className="ml-auto flex gap-2">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  sortBy === 'recent' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                }`}
              >
                Mais recentes
              </button>
              <button
                onClick={() => setSortBy('best')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  sortBy === 'best' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                }`}
              >
                Melhores
              </button>
            </div>
          </div>
        </div>

        {/* Reviews list */}
        <div className="space-y-4 mb-8">
          {filteredReviews.map((review, index) => (
            <div key={review.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5">
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 ${AVATAR_COLORS[index % AVATAR_COLORS.length]} rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0`}>
                  {review.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900">{review.name}</span>
                    {review.verified && (
                      <div className="flex items-center gap-1 text-xs text-green-600 font-semibold">
                        <CheckCircle size={12} />
                        Compra verificada
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => (
                        <Star
                          key={i}
                          size={13}
                          className={i <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{review.product}</span>
                  </div>
                  <p className="text-gray-700 mt-2 leading-relaxed">"{review.comment}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top reviewers */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-6">
          <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            🏆 Melhores Avaliadores do Mês
          </h3>
          <div className="space-y-3">
            {TOP_REVIEWERS.map((reviewer, index) => (
              <div key={reviewer.name} className="flex items-center gap-3">
                <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-black text-sm">
                  {index + 1}
                </div>
                <span className="font-bold text-gray-900 flex-1">{reviewer.name}</span>
                <span className="text-sm text-gray-500">{reviewer.count} avaliações</span>
                <div className="flex">
                  {[...Array(reviewer.rating)].map((_, i) => (
                    <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={() => navigate("/")}
            className="font-black text-lg px-8 py-5 rounded-xl shadow-lg"
            style={{ background: 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' }}
          >
            🛍️ DEIXE SUA AVALIAÇÃO E GANHE 10% OFF
          </Button>
        </div>
      </div>
    </div>
  );
}
