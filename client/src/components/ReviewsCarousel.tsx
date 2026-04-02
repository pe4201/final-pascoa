// ReviewsCarousel - Carrossel de avaliações de clientes
// Design: "Urgência Vibrante" - auto-scroll, fotos de avatar, prova social

import { useState, useEffect, useRef } from "react";
import { Star, CheckCircle } from "lucide-react";
import { REVIEWS } from "@/lib/data";

const AVATAR_COLORS = [
  "bg-purple-500", "bg-blue-500", "bg-green-500", "bg-amber-500",
  "bg-red-500", "bg-pink-500", "bg-indigo-500", "bg-teal-500"
];

export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % REVIEWS.length);
    }, 3500);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoPlay();
  };

  return (
    <div className="relative overflow-hidden">
      {/* Cards container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REVIEWS.slice(0, 6).map((review, index) => (
          <div
            key={review.id}
            className={`bg-white rounded-2xl p-5 shadow-md border border-gray-100 transition-all duration-300 ${
              index === activeIndex ? 'ring-2 ring-purple-300 shadow-lg' : ''
            }`}

          >
            {/* Stars */}
            <div className="flex gap-0.5 mb-3">
              {[1,2,3,4,5].map(i => (
                <Star
                  key={i}
                  size={14}
                  className={i <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
                />
              ))}
            </div>

            {/* Comment */}
            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              "{review.comment}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 ${AVATAR_COLORS[index % AVATAR_COLORS.length]} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                {review.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-gray-900 text-sm truncate">{review.name}</span>
                  {review.verified && (
                    <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs text-gray-400">{review.date} • {review.product}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-5">
        {REVIEWS.slice(0, 6).map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? 'w-6 bg-purple-600'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            style={index === activeIndex ? { backgroundColor: 'oklch(0.38 0.18 295)' } : {}}
          />
        ))}
      </div>
    </div>
  );
}
