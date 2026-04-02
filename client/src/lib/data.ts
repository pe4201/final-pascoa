// EggExpress - Dados do site
// Design: "Urgência Vibrante" - foco em conversão e prova social

export interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  flavors: string[];
  description: string;
  badge?: string;
  badgeColor?: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  product: string;
  avatar?: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  flavor: string;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "ovo-tradicional",
    name: "Ovo Tradicional",
    weight: "250g",
    price: 19.90,
    originalPrice: 24.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496816527/GuzJe4whho87M3p3rZXxEz/ovo-tradicional-ZjAhFxcR9Pi4WE42tTKoyf.webp",
    rating: 4.8,
    reviewCount: 142,
    flavors: ["Chocolate ao Leite", "Chocolate Meio Amargo", "Chocolate Branco", "Chocolate com Avelã"],
    description: "Ovo de Páscoa clássico com recheio surpresa. Perfeito para presentear crianças e adultos!",
    badge: "MAIS VENDIDO",
    badgeColor: "bg-amber-500",
    featured: true,
  },
  {
    id: "ovo-premium",
    name: "Ovo Premium",
    weight: "500g",
    price: 39.90,
    originalPrice: 49.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496816527/GuzJe4whho87M3p3rZXxEz/ovo-premium-KL8hGGSCsYSDmRdQb6SaR4.webp",
    rating: 4.9,
    reviewCount: 218,
    flavors: ["Chocolate Belga ao Leite", "Chocolate Belga Meio Amargo", "Chocolate Belga Branco", "Trufa de Maracujá", "Trufa de Limão"],
    description: "Ovo premium com chocolate belga importado e recheio de trufas artesanais. Uma experiência única!",
    badge: "FRETE GRÁTIS",
    badgeColor: "bg-green-600",
    featured: true,
  },
  {
    id: "ovo-deluxe",
    name: "Ovo Deluxe",
    weight: "1kg",
    price: 79.90,
    originalPrice: 99.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496816527/GuzJe4whho87M3p3rZXxEz/ovo-deluxe-5AaKXJCeoLFYCg5Vuo2b9S.webp",
    rating: 5.0,
    reviewCount: 87,
    flavors: ["Chocolate Branco com Flores", "Chocolate ao Leite Especial", "Chocolate Ruby", "Chocolate Dark 70%", "Caramelo Salgado"],
    description: "O presente perfeito! Ovo gigante de 1kg com decoração artesanal e caixa presente exclusiva.",
    badge: "EXCLUSIVO",
    badgeColor: "bg-purple-700",
    featured: true,
  },
  {
    id: "ovo-infantil",
    name: "Ovo Infantil",
    weight: "150g",
    price: 14.90,
    originalPrice: 18.90,
    image: "https://images.unsplash.com/photo-1615478503562-ec2d8aa0e24e?w=500&q=80",
    rating: 4.7,
    reviewCount: 203,
    flavors: ["Chocolate ao Leite", "Chocolate Branco", "Chocolate com Confetes"],
    description: "Ovo especial para as crianças! Com brinquedo surpresa dentro e chocolate cremoso.",
    badge: "INFANTIL",
    badgeColor: "bg-pink-500",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "1",
    name: "Ana Silva",
    rating: 5,
    comment: "Ovo chegou em 25 minutos! Perfeito e bem embalado. Meus filhos amaram!",
    date: "Hoje",
    product: "Ovo Premium 500g",
    verified: true,
  },
  {
    id: "2",
    name: "Carlos Mendes",
    rating: 5,
    comment: "Mais rápido que iFood! Recomendo demais. Chocolate de qualidade.",
    date: "Hoje",
    product: "Ovo Tradicional 250g",
    verified: true,
  },
  {
    id: "3",
    name: "Fernanda Costa",
    rating: 5,
    comment: "Ovo chegou intacto e lindo! Embalagem impecável. Já pedi 3 vezes!",
    date: "Ontem",
    product: "Ovo Deluxe 1kg",
    verified: true,
  },
  {
    id: "4",
    name: "Roberto Lima",
    rating: 5,
    comment: "Atendimento excelente! Chegou antes do prazo. Chocolate delicioso!",
    date: "Ontem",
    product: "Ovo Premium 500g",
    verified: true,
  },
  {
    id: "5",
    name: "Maria Santos",
    rating: 5,
    comment: "Perfeito para crianças! Meu filho ficou encantado com o brinquedo surpresa.",
    date: "2 dias atrás",
    product: "Ovo Infantil 150g",
    verified: true,
  },
  {
    id: "6",
    name: "João Pereira",
    rating: 5,
    comment: "Esqueci de comprar ovo, salvaram minha Páscoa! Entrega super rápida.",
    date: "2 dias atrás",
    product: "Ovo Deluxe 1kg",
    verified: true,
  },
  {
    id: "7",
    name: "Patrícia Oliveira",
    rating: 4,
    comment: "Muito bom! Chocolate gostoso e entrega dentro do prazo.",
    date: "3 dias atrás",
    product: "Ovo Tradicional 250g",
    verified: true,
  },
  {
    id: "8",
    name: "Lucas Rodrigues",
    rating: 5,
    comment: "Melhor ovo de Páscoa que já comi! Vale cada centavo.",
    date: "3 dias atrás",
    product: "Ovo Premium 500g",
    verified: true,
  },
];

export const RECENT_PURCHASES = [
  { name: "Ana S.", location: "Vila Mariana", product: "Ovo Premium 500g", time: "2 min atrás" },
  { name: "Carlos M.", location: "Moema", product: "Ovo Deluxe 1kg", time: "5 min atrás" },
  { name: "Fernanda C.", location: "Pinheiros", product: "Ovo Tradicional 250g", time: "8 min atrás" },
  { name: "Roberto L.", location: "Itaim Bibi", product: "Ovo Premium 500g", time: "12 min atrás" },
  { name: "Maria S.", location: "Brooklin", product: "Ovo Infantil 150g", time: "15 min atrás" },
];

export const DELIVERY_TIMES = [
  { name: "João", time: "28 minutos", rating: 5 },
  { name: "Ana", time: "25 minutos", rating: 5 },
  { name: "Carlos", time: "30 minutos", rating: 5 },
];

export const FREE_SHIPPING_THRESHOLD = 35;
export const PIX_DISCOUNT = 0.05; // 5%

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function calculatePixTotal(total: number): number {
  return total * (1 - PIX_DISCOUNT);
}

export function hasFreeshipping(total: number): boolean {
  return total >= FREE_SHIPPING_THRESHOLD;
}

export function getShippingCost(total: number): number {
  return hasFreeshipping(total) ? 0 : 5.99;
}

export function generateOrderId(): string {
  return `EGG${Date.now().toString(36).toUpperCase()}`;
}

export function generateDiscountCode(): string {
  return `OVOFELIZ${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}
