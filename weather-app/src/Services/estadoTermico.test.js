import estadoTermico from './estadoTermico';

test('clasifica la temperatura en frío, templado o calor', () => {
    expect(estadoTermico('-3')).toBe('frio');
    expect(estadoTermico('11')).toBe('frio');
    expect(estadoTermico('12')).toBe('templado');
    expect(estadoTermico('25')).toBe('templado');
    expect(estadoTermico('26')).toBe('calor');
    expect(estadoTermico(undefined)).toBe('cargando');
    expect(estadoTermico(null)).toBe('cargando');
    expect(estadoTermico('')).toBe('cargando');
});
