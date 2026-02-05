import { useState } from 'react';
import './Formulario.css';

export function Formulario({ onAgregar }) {
  const [texto, setTexto] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    onAgregar(texto);
    setTexto('');
  }

  const handleChange = e => {
    setTexto(e.target.value);
  }

  return (
    <div className='form-container'>
      <span>Agregar Tarea</span>
      <form onSubmit={handleSubmit}>
        <input type='text' value={texto} onChange={handleChange} placeholder='Tarea' required />
        <button type='submit'>Agregar</button>
      </form>
    </div>
  )
}