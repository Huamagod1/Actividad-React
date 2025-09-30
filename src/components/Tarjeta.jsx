import React from 'react';

/**
 * Componente Tarjeta.
 *
 * CONCEPTO CLAVE: PROPS (Propiedades)
 * - Este componente recibe los datos ({ nombre, edad, profesion, imagenUrl }) de su componente padre (App).
 * - Utilizamos la DESTRUCTURACIÓN ({ ... }) para tomar los valores pasados en una sola línea.
 * - Este componente es "tonto" (presentacional) porque solo muestra lo que se le da; no maneja estado ni lógica de negocio.
 */
function Tarjeta({ nombre, edad, profesion, imagenUrl }) {
    
    // El componente retorna JSX (una mezcla de JavaScript y HTML).
    return (
        // Utilizamos las clases CSS definidas en App.css
        <div className="tarjeta">
            
            <div className="tarjeta-header">
                {/* Mostramos la imagen (o un placeholder si no hay URL válida) */}
                <img 
                    src={imagenUrl || "https://placehold.co/90x90/55efc4/ffffff?text=PERFIL"} 
                    alt={`Perfil de ${nombre}`}
                    className="tarjeta-imagen"
                />
                
                {/* Mostrando los valores de las props dentro de llaves {} */}
                <h2>{nombre}</h2>
                <p className="tarjeta-profesion">{profesion}</p>
            </div>
            
            {/* Mostrando la edad */}
            <p>Edad: <strong>{edad}</strong> años</p>
        </div>
    );
}

// Exportamos el componente para que pueda ser importado y usado por App.jsx
export default Tarjeta;