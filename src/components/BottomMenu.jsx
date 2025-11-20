// src/components/BottomMenu.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { GlobeIcon, FireIcon, UserIcon } from "./Icons";

export function BottomMenu() {
  const location = useLocation();
  const activePath = location.pathname;

  // Função para definir a cor do ícone (Ativo = Rosa, Inativo = Cinza/Preto)
  const getIconColor = (path) => activePath === path ? "#FF50A8" : "black";

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t-2 border-black flex items-center justify-around px-6 z-[1000]">
      
      {/* Botão Mapa */}
      <Link to="/map" className="p-2 hover:bg-gray-100 rounded-full">
         {/* Clonamos o ícone para passar a cor nova */}
         <div style={{ color: getIconColor("/map") }}>
            <GlobeIcon />
         </div>
      </Link>

      {/* Botão Feed (Fogo) */}
      <Link to="/feed" className="p-2 hover:bg-gray-100 rounded-full">
        <div style={{ color: getIconColor("/feed") }}>
            {/* Usando SVG direto aqui para garantir a cor de preenchimento se necessário */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill={activePath === '/feed' ? "#FF50A8" : "none"} stroke={activePath === '/feed' ? "#FF50A8" : "black"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.148-.224-4.078.425-5.436A9 9 0 0 1 20.6 19.2c.463.395 1.168.644 2.15.8h.25a9 9 0 0 1-15.972 1.078C4.97 20.966 6.34 21 7 21c1.833 0 2.325-1.213 1.5-6.5z"></path>
            </svg>
        </div>
      </Link>

      {/* Botão Perfil (User) */}
      <Link to="/profile" className="p-2 hover:bg-gray-100 rounded-full">
         <div style={{ color: getIconColor("/profile") }}>
            <UserIcon />
         </div>
      </Link>
    </div>
  );
}