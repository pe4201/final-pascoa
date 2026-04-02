// App.tsx - EggExpress Delivery de Ovos de Páscoa
// Design: "Urgência Vibrante" - layout com header, rotas e providers

import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import { AddressProvider } from "./contexts/AddressContext";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import Reviews from "./pages/Reviews";
import Header from "./components/Header";
import TrustBar from "./components/TrustBar";
import CartDrawer from "./components/CartDrawer";
import LocationModal from "./components/LocationModal";
import PurchaseNotification from "./components/PurchaseNotification";

function AppLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  useEffect(() => {
    // Show location modal after 1 second
    const timer = setTimeout(() => {
      const hasSeenModal = sessionStorage.getItem("location-modal-seen");
      if (!hasSeenModal) {
        setLocationModalOpen(true);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCloseLocationModal = () => {
    setLocationModalOpen(false);
    sessionStorage.setItem("location-modal-seen", "true");
  };

  return (
    <>
      <TrustBar />
      <Header onCartClick={() => setCartOpen(true)} />
      
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/obrigado" component={ThankYou} />
        <Route path="/avaliacoes" component={Reviews} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      
      {locationModalOpen && (
        <LocationModal onClose={handleCloseLocationModal} />
      )}

      <PurchaseNotification />

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-xl flex items-center justify-center text-2xl transition-all hover:scale-110"
        title="Falar no WhatsApp"
      >
        💬
      </a>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AddressProvider>
          <CartProvider>
            <TooltipProvider>
              <Toaster position="top-right" />
              <AppLayout />
            </TooltipProvider>
          </CartProvider>
        </AddressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
