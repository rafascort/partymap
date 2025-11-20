// src/components/LoadingScreen.jsx
import React, { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }) {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // 1. Aguarda 1.5 segundos (1500ms) exibindo a tela
    const timer = setTimeout(() => {
      setIsFading(true); // Ativa a animação de sumir (fade-out)
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isFading) {
      // 2. Aguarda o tempo da animação (700ms) terminar para remover o componente
      const cleanup = setTimeout(onComplete, 700);
      return () => clearTimeout(cleanup);
    }
  }, [isFading, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-in-out ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* NOTA: O background com os ícones de festa (padrão) precisa ser uma imagem.
          Se você tiver o arquivo do background, adicione na div abaixo como 'bg-[url(/fundo.png)]'
      */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-repeat space-y-4">
         {/* Placeholder para o padrão de fundo se você tiver a imagem depois */}
      </div>

      {/* Logo Centralizada */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-48 h-48 md:w-64 md:h-64 animate-bounce-slow">
            {/* Usando a logo que já está no seu projeto */}
            <img 
                src="/logo.PNG" 
                alt="PartyMap Logo" 
                className="w-full h-full object-contain drop-shadow-xl" 
            />
        </div>
      </div>
    </div>
  );
}