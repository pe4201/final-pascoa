// AddressForm - Formulário de endereço com busca de CEP via ViaCEP
// Design: "Urgência Vibrante" - validação em tempo real, feedback visual

import { useState, useCallback, useEffect } from "react";
import { MapPin, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAddress, Address } from "@/contexts/AddressContext";
import { useGeolocation } from "@/hooks/useGeolocation";
import { toast } from "sonner";

interface AddressFormProps {
  onComplete?: () => void;
}

export default function AddressForm({ onComplete }: AddressFormProps) {
  const { address, setAddress } = useAddress();
  const { location } = useGeolocation();
  const [showLocationHint, setShowLocationHint] = useState(false);
  const [formData, setFormData] = useState<Address>(
    address || {
      cep: "",
      street: "",
      number: "",
      complement: "",
      neighborhood: "",
      city: "",
      state: "",
    }
  );
  const [loading, setLoading] = useState(false);
  const [cepError, setCepError] = useState("");
  const [cepSuccess, setCepSuccess] = useState(false);

  // Atualizar cidade e estado quando localização for detectada
  useEffect(() => {
    if (location && !address) {
      setFormData(prev => ({
        ...prev,
        city: location.city,
        state: location.state,
      }));
      setShowLocationHint(true);
    }
  }, [location, address]);

  // Buscar CEP via ViaCEP
  const handleCepChange = useCallback(async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, "");
    setFormData(prev => ({ ...prev, cep: cleanCep }));

    if (cleanCep.length !== 8) {
      setCepError("");
      setCepSuccess(false);
      return;
    }

    setLoading(true);
    setCepError("");
    setCepSuccess(false);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      if (data.erro) {
        setCepError("CEP não encontrado");
        toast.error("CEP não encontrado. Verifique e tente novamente.");
      } else {
        setFormData(prev => ({
          ...prev,
          street: data.logradouro || "",
          neighborhood: data.bairro || "",
          city: data.localidade || "",
          state: data.uf || "",
        }));
        setCepSuccess(true);
        toast.success(`CEP encontrado! ${data.localidade}, ${data.uf}`);
      }
    } catch (error) {
      setCepError("Erro ao buscar CEP");
      toast.error("Erro ao buscar CEP. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validações
    if (!formData.cep || formData.cep.length !== 8) {
      toast.error("CEP inválido");
      return;
    }
    if (!formData.street) {
      toast.error("Rua é obrigatória");
      return;
    }
    if (!formData.number) {
      toast.error("Número é obrigatório");
      return;
    }
    if (!formData.neighborhood) {
      toast.error("Bairro é obrigatório");
      return;
    }
    if (!formData.city) {
      toast.error("Cidade é obrigatória");
      return;
    }

    setAddress(formData);
    toast.success("Endereço salvo com sucesso!");
    onComplete?.();
  };

  const isValid = formData.cep && formData.street && formData.number && formData.neighborhood && formData.city && formData.state;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <MapPin size={18} className="text-purple-700" style={{ color: 'oklch(0.38 0.18 295)' }} />
        <h3 className="font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Endereço de Entrega
        </h3>
      </div>

      {showLocationHint && location && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
          <MapPin size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-xs font-bold text-blue-700">📍 Localização detectada</p>
            <p className="text-sm text-blue-800 mt-0.5">
              Cidade: <strong>{location.city}, {location.state}</strong> • Distância: <strong>{location.distance}km</strong>
            </p>
            <button
              type="button"
              onClick={() => setShowLocationHint(false)}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold mt-1 underline"
            >
              Fechar dica
            </button>
          </div>
        </div>
      )}

      {/* CEP */}
      <div>
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
          CEP *
        </label>
        <div className="relative">
          <input
            type="text"
            value={formData.cep}
            onChange={e => handleCepChange(e.target.value)}
            placeholder="00000-000"
            maxLength={8}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
            style={cepSuccess ? { borderColor: '#16a34a' } : cepError ? { borderColor: '#dc2626' } : {}}
          />
          {loading && (
            <Loader2 size={16} className="absolute right-3 top-3 text-gray-400 animate-spin" />
          )}
          {cepSuccess && !loading && (
            <CheckCircle size={16} className="absolute right-3 top-3 text-green-500" />
          )}
          {cepError && !loading && (
            <AlertCircle size={16} className="absolute right-3 top-3 text-red-500" />
          )}
        </div>
        {cepError && <p className="text-xs text-red-500 mt-1">{cepError}</p>}
      </div>

      {/* Street */}
      <div>
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
          Rua *
        </label>
        <input
          type="text"
          value={formData.street}
          onChange={e => setFormData(prev => ({ ...prev, street: e.target.value }))}
          placeholder="Rua Principal"
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
        />
      </div>

      {/* Number and Complement */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
            Número *
          </label>
          <input
            type="text"
            value={formData.number}
            onChange={e => setFormData(prev => ({ ...prev, number: e.target.value }))}
            placeholder="123"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
            Complemento (opcional)
          </label>
          <input
            type="text"
            value={formData.complement || ""}
            onChange={e => setFormData(prev => ({ ...prev, complement: e.target.value }))}
            placeholder="Apto 42"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          />
        </div>
      </div>

      {/* Neighborhood and City */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
            Bairro *
          </label>
          <input
            type="text"
            value={formData.neighborhood}
            onChange={e => setFormData(prev => ({ ...prev, neighborhood: e.target.value }))}
            placeholder="Centro"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
            Cidade *
          </label>
          <input
            type="text"
            value={formData.city}
            onChange={e => setFormData(prev => ({ ...prev, city: e.target.value }))}
            placeholder="São Paulo"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          />
        </div>
      </div>

      {/* State */}
      <div>
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-1.5">
          Estado *
        </label>
        <input
          type="text"
          value={formData.state}
          onChange={e => setFormData(prev => ({ ...prev, state: e.target.value.toUpperCase() }))}
          placeholder="SP"
          maxLength={2}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
        />
      </div>

      {/* Address preview */}
      {isValid && (
        <div className="bg-green-50 rounded-lg p-3 border border-green-200">
          <p className="text-xs font-bold text-green-700 mb-1">✓ Endereço completo:</p>
          <p className="text-sm text-green-800">
            {formData.street}, {formData.number}
            {formData.complement ? ` - ${formData.complement}` : ""} • {formData.neighborhood} • {formData.city}, {formData.state}
          </p>
        </div>
      )}

      <Button
        type="submit"
        disabled={!isValid}
        className="w-full font-black text-base py-5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: isValid ? 'linear-gradient(135deg, oklch(0.38 0.18 295), oklch(0.28 0.2 295))' : '#ccc' }}
      >
        ✓ CONFIRMAR ENDEREÇO
      </Button>
    </form>
  );
}
