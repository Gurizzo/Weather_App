import React, { Component } from 'react';
import './App.css';
import { Col, Row } from 'react-flexbox-grid';
import LocationList from './components/WeatherLocation/LocationList';
import AcercaDe from './components/AcercaDe';
import LogoGato from './components/LogoGato';
import { LIMITE_FRIO, LIMITE_CALOR } from './Services/estadoTermico';

const cities = [

  'Montevideo,uy',
  'Washington,us',
  'Bogota,col',
  'Ciudad de mexico, mx',
  'Madrid, es',
  'Lima, pe',
  'Tokio, jpn'
];

class App extends Component {

  handleSelectionLocation = city => {

    console.log("handleSelectionLocation")

  }

  render() {

    return (

      <main className="tablero">
        <div className="franjaAdvertencia" aria-hidden="true" />

        <Row className="cabecera" middle="md">
          <Col xs={12} md={4}>
            <section className="panelLateral">
              <h2 className="tituloLateral">Clima actual</h2>
              <dl className="datosMono">
                <dt>CIUDADES:</dt><dd>{cities.length}</dd>
                <dt>UNIDAD:</dt><dd>°C</dd>
                <dt>FUENTE:</dt><dd>OPENWEATHER</dd>
              </dl>
            </section>
          </Col>

          <Col xs={12} md={4} className="columnaCentro">
            <header className="centro">
              <LogoGato />
              <h1 className="tituloApp">Weather App</h1>
              <p className="subtituloApp">El gato vigila el cielo</p>
            </header>
          </Col>

          <Col xs={12} md={4}>
            <section className="panelLateral panelEstado">
              <h2 className="tituloLateral">Estado</h2>
              <ul className="leyenda">
                <li><span className="muestra frio" />Frío · menos de {LIMITE_FRIO} °C</li>
                <li><span className="muestra templado" />Templado · {LIMITE_FRIO} a {LIMITE_CALOR - 1} °C</li>
                <li><span className="muestra calor" />Calor · {LIMITE_CALOR} °C o más</li>
              </ul>
            </section>
          </Col>
        </Row>

        <LocationList cities={cities} onSelectedLocation={this.handleSelectionLocation} />

        <div className="barraInferior">Weather App // Clima en vivo</div>

        <AcercaDe />

        <div className="franjaAdvertencia" aria-hidden="true" />
      </main>

    );

  }

}

export default App;
