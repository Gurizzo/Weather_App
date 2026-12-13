// Clasifica la temperatura (en °C) para pintar la tarjeta de cada ciudad:
// frío (celeste), templado (verde) o calor (rojo).
export const LIMITE_FRIO = 12;
export const LIMITE_CALOR = 26;

const estadoTermico = temperatura => {
    // Sin datos todavía (null, undefined o texto vacío): la tarjeta queda como "cargando".
    if (temperatura === null || temperatura === undefined || temperatura === '') return 'cargando';
    const grados = Number(temperatura);
    if (Number.isNaN(grados)) return 'cargando';
    if (grados < LIMITE_FRIO) return 'frio';
    if (grados >= LIMITE_CALOR) return 'calor';
    return 'templado';
};

export default estadoTermico;
