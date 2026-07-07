import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';
import { useState } from 'react';
import CoordenadaFlecha from './CoordenadaFlecha';
function App() {
  const [texto2, setTexto2] = useState('');
  const [datos,setDatos] = useState({
    nombre:'',
    edad:'',
    estudios:false
  });

  const [numero, setNumero] = useState('');
  const [texto,setTexto] = useState('');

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
  function cambiarNumero(event){
    const entrada=event.target.value;
    console.log(entrada.length);
    let cant=0
    for(let i=0;i<entrada.length;i++){
      if(entrada[i]>='0' && entrada[i]<='1'){
        cant++;
      }
      if(cant==entrada.length){
        setNumero(entrada);
      }
      }
  }
  function cambiarTexto(event){
    setTexto(event.target.value);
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
      <p>Ingrese un número binario: {numero}</p>
      <input type="text" value={numero} onChange={cambiarNumero} />
      <p>
        <textarea value={texto} onChange={cambiarTexto} cols="100" rows="5" placeholder="Escribe algo..." />
      </p>
      <p>
        <textarea value={texto}  cols="100" rows="5"  />

      </p>
      <p>Cantidad de caracteres: {texto.length}</p>
    </div>
  );
}

export default App;
