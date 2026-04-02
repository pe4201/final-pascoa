// AddressContext - Contexto para armazenar endereço de entrega
// Design: "Urgência Vibrante" - persistência de dados

import { createContext, useContext, useState, ReactNode } from "react";

export interface Address {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
}

interface AddressContextType {
  address: Address | null;
  setAddress: (address: Address) => void;
  clearAddress: () => void;
  isComplete: boolean;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export function AddressProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<Address | null>(() => {
    const saved = localStorage.getItem("delivery-address");
    return saved ? JSON.parse(saved) : null;
  });

  const handleSetAddress = (newAddress: Address) => {
    setAddress(newAddress);
    localStorage.setItem("delivery-address", JSON.stringify(newAddress));
  };

  const clearAddress = () => {
    setAddress(null);
    localStorage.removeItem("delivery-address");
  };

  const isComplete = address !== null && 
    !!address.cep && 
    !!address.street && 
    !!address.number && 
    !!address.neighborhood && 
    !!address.city && 
    !!address.state;

  return (
    <AddressContext.Provider value={{ address, setAddress: handleSetAddress, clearAddress, isComplete }}>
      {children}
    </AddressContext.Provider>
  );
}

export function useAddress() {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error("useAddress must be used within AddressProvider");
  }
  return context;
}
