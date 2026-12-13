import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';
import paquete from '../package.json';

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

test('el "Acerca de" muestra la versión de package.json, el autor, los enlaces y los créditos', () => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));

  render(<App />);

  expect(screen.getByText('OpenWeather', { selector: 'footer a' })).toHaveAttribute('href', 'https://openweathermap.org/');
  expect(screen.getByAltText('Logo de OpenWeather').closest('a')).toHaveAttribute('href', 'https://openweathermap.org/');
  fireEvent.click(screen.getByRole('button', { name: 'Acerca de' }));

  expect(screen.getByText(`Versión ${paquete.version}`)).toBeInTheDocument();
  expect(screen.getByText('Autor: Gurizzo')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Portfolio' })).toHaveAttribute('href', 'https://gurizzo.github.io/Portfolio/');
  expect(screen.getByRole('link', { name: 'Código en GitHub' })).toHaveAttribute('href', 'https://github.com/Gurizzo/Weather_App');
  expect(screen.getByRole('link', { name: 'Weather Icons' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Roboto' })).toBeInTheDocument();
  expect(screen.getAllByAltText('Logo de OpenWeather')).toHaveLength(2);

  vi.unstubAllGlobals();
});
