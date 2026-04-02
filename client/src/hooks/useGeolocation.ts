// useGeolocation - Hook para gerenciar geolocalização e persistência em cookies
// Design: "Urgência Vibrante" - busca de localização automática

import { useState, useEffect } from "react";

export interface LocationData {
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  distance: string; // distância do usuário em km
}

const COOKIE_NAME = "eggexpress_location";
const COOKIE_EXPIRY_DAYS = 30;

export function useGeolocation() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Salvar localização em cookie
  const saveToCookie = (data: LocationData) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + COOKIE_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
    const cookieValue = encodeURIComponent(JSON.stringify(data));
    document.cookie = `${COOKIE_NAME}=${cookieValue};expires=${expires.toUTCString()};path=/`;
  };

  // Recuperar localização do cookie
  const getFromCookie = (): LocationData | null => {
    const name = COOKIE_NAME + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookieArray = decodedCookie.split(";");
    
    for (let cookie of cookieArray) {
      cookie = cookie.trim();
      if (cookie.indexOf(name) === 0) {
        try {
          return JSON.parse(cookie.substring(name.length));
        } catch {
          return null;
        }
      }
    }
    return null;
  };

  // Buscar cidade via coordenadas (Geocoding reverso)
  const getCityFromCoordinates = async (lat: number, lon: number) => {
    try {
      // Usar API pública de geocoding (OpenStreetMap Nominatim)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
        {
          headers: {
            "Accept-Language": "pt-BR",
          },
        }
      );
      const data = await response.json();
      
      // Extrair cidade e estado
      const city = data.address?.city || data.address?.town || data.address?.village || "Desconhecida";
      const state = data.address?.state_code?.toUpperCase() || "XX";
      
      // Calcular distância aproximada (em km) - simulado para demo
      const distance = (Math.random() * 5 + 1).toFixed(1);

      return { city, state, distance };
    } catch (err) {
      console.error("Erro ao buscar cidade:", err);
      return null;
    }
  };

  useEffect(() => {
    // Tentar recuperar do cookie primeiro
    const cachedLocation = getFromCookie();
    if (cachedLocation) {
      setLocation(cachedLocation);
      setLoading(false);
      return;
    }

    // Se não houver no cookie, solicitar geolocalização
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const cityData = await getCityFromCoordinates(latitude, longitude);

        if (cityData) {
          const locationData: LocationData = {
            city: cityData.city,
            state: cityData.state,
            latitude,
            longitude,
            distance: cityData.distance,
          };
          setLocation(locationData);
          saveToCookie(locationData);
        } else {
          setError("Não foi possível identificar sua cidade");
        }
        setLoading(false);
      },
      (err) => {
        console.error("Erro de geolocalização:", err);
        setError("Permissão de localização negada");
        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000, // 5 minutos
      }
    );
  }, []);

  return { location, loading, error };
}
