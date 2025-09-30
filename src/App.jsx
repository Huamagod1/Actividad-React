import React from 'react'; 
import './App.css'; 
import Tarjeta from './components/Tarjeta.jsx'; 
import fotoLevi from './assets/Levi.jpg';
import fotoKamado from './assets/kamado.jpg';
import fotolight from './assets/light.jpg';
import fotoLelouch from './assets/Lelouch.jpg';

// ----------------------------------------------------
// DATOS EXTERNOS (Simulando una API)
// ----------------------------------------------------
// Los datos viven fuera del componente para simular que vienen de una fuente externa.
const datosPersonasEstaticos = [
    {
        nombre: "Fernando Huamanchumo",
        edad: 32,
        profesion: "Ingeniero de Software Senior",
        imagenUrl: fotoLevi, 
    },
    {
        nombre: "Sofia Ramirez",
        edad: 28,
        profesion: "Diseñadora UX/UI",
        imagenUrl: fotoKamado,
    },
    {
        nombre: "Carlos Mena",
        edad: 45,
        profesion: "Analista de Datos",
        imagenUrl: fotolight,
    },
    {
        nombre: "Ana García",
        edad: 24,
        profesion: "Desarrolladora Frontend",
        imagenUrl: fotoLelouch,
    },
];


function App() {

  return (
      <div className="app-container">
          <h1>Tarjetas de Presentación (Básico)</h1>
          <p>Componentes, Props, Listas y Modularidad.</p>

          <div className="contenedor-tarjetas">
              
              {}
              {datosPersonasEstaticos.map((persona) => (
                  <Tarjeta
                      key={persona.nombre}
                      nombre={persona.nombre} 
                      edad={persona.edad}     
                      profesion={persona.profesion} 
                      imagenUrl={persona.imagenUrl} 
                  />
              ))}
          </div>
      </div>
  );
}

export default App;
