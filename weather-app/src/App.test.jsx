import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

const respuestaDePrueba = {
  main: { humidity: 50, temp: 293.15 },
  wind: { speed: 3 },
  weather: [{ id: 800 }],
};

test('muestra el título y las ciudades con su clima', async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ json: () => Promise.resolve(respuestaDePrueba) })));

  render(<App />);

  expect(screen.getByText('Weather App')).toBeInTheDocument();
  expect(screen.getByText('Montevideo,uy')).toBeInTheDocument();
  const temperaturas = await screen.findAllByText('20');
  expect(temperaturas).toHaveLength(7);

  vi.unstubAllGlobals();
});
