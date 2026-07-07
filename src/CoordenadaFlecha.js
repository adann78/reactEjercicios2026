import React, { useState, useEffect } from "react";

function CoordenadaFlecha() {
    const [posicion, setPosicion] = useState({ x: 0, y: 0 });

    const fijarPosicion = (e) => {
        setPosicion({ x: e.clientX, y: e.clientY });
    };

    useEffect(() => {
        window.addEventListener('mousemove', fijarPosicion);
        return () => {
            window.removeEventListener('mousemove', fijarPosicion);
            console.log('componente desmontado');
        };
    }, []);

    return (
        <div>
            {posicion.x}, {posicion.y}
        </div>
    );
}

export default CoordenadaFlecha;
