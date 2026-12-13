import React, { useState } from 'react';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import Typography from '@material-ui/core/Typography';
import logoOpenWeather from '../../assets/logo-openweather.svg';
import './estilos.css';

// La versión sale de package.json al compilar (ver `define` en vite.config.js).
export const versionApp = __VERSION_APP__;

const enlacePortfolio = 'https://gurizzo.github.io/Portfolio/';
const enlaceRepo = 'https://github.com/Gurizzo/Weather_App';

// Créditos de terceros: tienen que coincidir con la sección "Créditos" del README.
const creditos = [
    {
        que: 'Datos del clima',
        nombre: 'OpenWeather',
        autor: 'OpenWeather Ltd.',
        licencia: 'ODbL (atribución obligatoria)',
        enlace: 'https://openweathermap.org/',
    },
    {
        que: 'Logo de OpenWeather',
        nombre: 'OpenWeather',
        autor: 'OpenWeather Ltd.',
        licencia: 'propia de OpenWeather (marca, se usa sin modificar)',
        logo: logoOpenWeather,
        enlace: 'https://openweathermap.org/faq',
    },
    {
        que: 'Íconos del clima',
        nombre: 'Weather Icons',
        autor: 'Erik Flowers (diseño original de Lukas Bischoff)',
        licencia: 'SIL OFL 1.1 (íconos) y MIT (CSS)',
        enlace: 'https://erikflowers.github.io/weather-icons/',
    },
    {
        que: 'Fuente',
        nombre: 'Roboto',
        autor: 'Christian Robertson, ParaType y Font Bureau',
        licencia: 'SIL OFL 1.1',
        enlace: 'https://github.com/google/fonts/tree/main/ofl/roboto',
    },
    {
        que: 'Ícono de la pestaña',
        nombre: 'Logo de React (plantilla de Create React App)',
        autor: 'Meta Platforms, Inc.',
        licencia: 'MIT',
        enlace: 'https://github.com/facebook/create-react-app',
    },
    {
        que: 'Librerías',
        nombre: 'React, Material-UI, react-flexbox-grid, convert-units y prop-types',
        autor: 'sus autores',
        licencia: 'MIT',
        enlace: 'https://github.com/Gurizzo/Weather_App#créditos',
    },
];

const EnlaceExterno = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const AcercaDe = () => {
    const [abierto, setAbierto] = useState(false);

    return (
        <footer className="pieDePagina">
            <span className="atribucionOpenWeather">
                <EnlaceExterno href="https://openweathermap.org/">
                    <img src={logoOpenWeather} alt="Logo de OpenWeather" className="logoOpenWeather" />
                </EnlaceExterno>
                <span>
                    Weather data provided by{' '}
                    <EnlaceExterno href="https://openweathermap.org/">OpenWeather</EnlaceExterno>
                </span>
            </span>
            <Button size="small" className="botonAcercaDe" onClick={() => setAbierto(true)}>
                Acerca de
            </Button>

            <Dialog open={abierto} onClose={() => setAbierto(false)} aria-labelledby="titulo-acerca-de" scroll="paper" PaperProps={{ className: 'panelAcercaDe' }}>
                <DialogTitle id="titulo-acerca-de">Weather App</DialogTitle>
                <DialogContent dividers className="contenidoAcercaDe">
                    <Typography variant="body1">Versión {versionApp}</Typography>
                    <Typography variant="body1">Autor: Gurizzo</Typography>
                    <Typography variant="body2" component="p">
                        <EnlaceExterno href={enlacePortfolio}>Portfolio</EnlaceExterno>
                        {' · '}
                        <EnlaceExterno href={enlaceRepo}>Código en GitHub</EnlaceExterno>
                    </Typography>

                    <Typography variant="subtitle1" component="h3" className="tituloCreditos">
                        Créditos
                    </Typography>
                    <ul className="listaCreditos">
                        {creditos.map(credito => (
                            <li key={credito.que}>
                                <strong>{credito.que}:</strong>{' '}
                                {credito.logo && (
                                    <img src={credito.logo} alt="Logo de OpenWeather" className="logoOpenWeather logoEnCreditos" />
                                )}
                                <EnlaceExterno href={credito.enlace}>{credito.nombre}</EnlaceExterno>
                                {' — '}{credito.autor}{' · Licencia '}{credito.licencia}
                            </li>
                        ))}
                    </ul>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAbierto(false)} className="botonAcercaDe">Cerrar</Button>
                </DialogActions>
            </Dialog>
        </footer>
    );
};

export default AcercaDe;
