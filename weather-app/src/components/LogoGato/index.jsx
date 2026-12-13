import React from 'react';

// Logo de Gurizzo: un gato dentro de un hexágono naranja, con los ojos celestes.
// Dibujo propio en SVG (sin recursos de terceros).
const LogoGato = ({ tamanio = 120 }) => (
    <svg
        className="logoGato"
        width={tamanio}
        height={tamanio * 136 / 120}
        viewBox="0 0 120 136"
        role="img"
        aria-label="Logo de Gurizzo: un gato en un hexágono"
    >
        <polygon points="60,4 114,35 114,101 60,132 6,101 6,35" fill="#050302" stroke="#ff8a1f" strokeWidth="5" strokeLinejoin="round" />
        <polygon points="60,20 100,43 100,93 60,116" fill="#3a1c04" />
        <path
            d="M34 92 L34 52 L45 29 L57 45 L63 45 L75 29 L86 52 L86 92 L60 108 Z"
            fill="#050302"
            stroke="#ff8a1f"
            strokeWidth="4"
            strokeLinejoin="round"
        />
        <path d="M41 65 L54 66 L48 74 Z" fill="#5ab8e8" />
        <path d="M79 65 L66 66 L72 74 Z" fill="#5ab8e8" />
        <path d="M56 81 L64 81 L60 86 Z" fill="#ff8a1f" />
    </svg>
);

export default LogoGato;
