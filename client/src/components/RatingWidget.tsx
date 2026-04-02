// RatingWidget - Widget de avaliações com breakdown de estrelas
// Design: "Urgência Vibrante" - prova social visual e impactante

import { Star } from "lucide-react";

interface RatingWidgetProps {
  compact?: boolean;
}

export default function RatingWidget({ compact = false }: RatingWidgetProps) {
  const breakdown = [
    { stars: 5, percent: 85, count: 415 },
    { stars: 4, percent: 12, count: 58 },
    { stars: 3, percent: 2, count: 10 },
    { stars: 2, percent: 0.5, count: 2 },
    { stars: 1, percent: 0.5, count: 2 },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex">
          {[1,2,3,4,5].map(i => (
            <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
          ))}
        </div>
        <span className="font-black text-gray-800 text-lg">4.9</span>
        <span className="text-gray-500 text-sm">(487 avaliações)</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      <div className="flex items-start gap-6">
        {/* Big score */}
        <div className="text-center flex-shrink-0">
          <div className="text-6xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            4.9
          </div>
          <div className="flex justify-center mt-1">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-gray-500 text-sm mt-1">487 avaliações</p>
        </div>

        {/* Breakdown bars */}
        <div className="flex-1 space-y-2">
          {breakdown.map(({ stars, percent, count }) => (
            <div key={stars} className="flex items-center gap-2">
              <span className="text-xs text-gray-500 w-14 text-right flex-shrink-0">
                {stars} {stars === 1 ? 'estrela' : 'estrelas'}
              </span>
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${percent}%`,
                    background: stars >= 4 ? 'oklch(0.82 0.18 85)' : stars === 3 ? '#94a3b8' : '#ef4444'
                  }}
                />
              </div>
              <span className="text-xs text-gray-400 w-8 flex-shrink-0">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
