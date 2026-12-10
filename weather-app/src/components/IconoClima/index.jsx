import React from 'react';
import PropTypes from 'prop-types';

// Reemplazo mínimo de react-weathericons (abandonado y con dependencias vulnerables).
// Genera el mismo <i class="wi wi-..."> que usa la hoja de estilos de Weather Icons
// que se carga desde el CDN en index.html.
const tamaniosDeFuente = {
    lg: '1.33333333em',
    '2x': '2em',
    '3x': '3em',
    '4x': '4em',
    '5x': '5em',
};

const IconoClima = ({ name, size, className }) => {
    const clases = ['wi', `wi-${name}`];
    if (size) clases.push(`wi-size-${size}`);
    if (className) clases.push(className);

    return (
        <i
            className={clases.join(' ')}
            style={{ fontSize: tamaniosDeFuente[size] || 'normal' }}
        />
    );
};

IconoClima.propTypes = {
    name: PropTypes.string.isRequired,
    size: PropTypes.oneOf(['lg', '2x', '3x', '4x', '5x']),
    className: PropTypes.string,
};

export default IconoClima;
