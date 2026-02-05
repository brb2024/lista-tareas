import './Tarea.css';

export function Tarea({ id, texto, onEliminar }) {
  const handleClick = () => {
    onEliminar(id);
  }

  return (
    <div className='tarea'>
      <span>{texto}</span>
      <button className='btn-borrar' onClick={handleClick}>Borrar</button>
    </div>
  )
}