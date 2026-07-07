import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';
import { useState } from 'react';
import CoordenadaFlecha from './CoordenadaFlecha';
function App() {
  const [texto, setTexto] = useState('');
  const [datos,setDatos] = useState({
    nombre:'',
    edad:'',
    estudios:false
  });
  function cambiarNombre(e){
    setDatos((valores)=>({...valores,nombre:e.target.value}));
  }
   function cambiarEdad(e){
    setDatos((valores)=>({...valores,edad:e.target.value}));

  }
   function cambiarEstudios(e){
    setDatos((valores)=>({...valores,estudios:!datos.estudios}));
  }
  function procesar(e) {
    e.preventDefault();
    alert(`Nombre: ${datos.nombre}, Edad: ${datos.edad}, Estudios: ${datos.estudios}`);
  }
  useEffect(() => {document.title = texto}, [texto])
  function cambiar(e){
    setTexto(e.target.value)
  }
  const [visible, setVisible] = useState(true);
  function ocultar(){
    setVisible(false);
  }
  return (
    <div>
      <div>
        <input type="text" placeholder="escribe algo" onChange={cambiar} />
        <div>{texto}</div>
        {visible ? <CoordenadaFlecha /> : <p>Se ha ocultado el componente</p>}
        <button onClick={ocultar}>Ocultar componente</button>
      </div>
      <form onSubmit={procesar}>
        <p>
          Ingrese su nombre
          <input type="text" placeholder="Nombre" value={datos.nombre} onChange={cambiarNombre} />
        </p>
        <p>
          Ingrese su edad
          <input type="number" placeholder="Edad" value={datos.edad} onChange={cambiarEdad} />
        </p>
        <p>
          <label>
            <input type="checkbox" checked={datos.estudios} onChange={cambiarEstudios} />
            Tiene estudios
          </label>
        </p>
        <button type="submit">Procesar</button>
      </form>
      <hr />
      <h3>Datos ingresados</h3>
      <p>Nombre: {datos.nombre}</p>
      <p>Edad: {datos.edad}</p>
      <p>Estudios: {datos.estudios ? 'Sí' : 'No'}</p>
    </div>
  );
}

export default App;
