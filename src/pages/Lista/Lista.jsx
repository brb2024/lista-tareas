import { useState } from 'react';
import Header from '../../components/Header';
import Formulario from '../../components/Formulario';
import Tarea from '../../components/Tarea';
import './Lista.css';

export function Lista() {
  const [tareas, setTareas] = useState([]);

  const agregar = texto => {
    const tarea = {
      id: Date.now(),
      texto: texto
    };

    setTareas([...tareas, tarea]);
  }

  const eliminar = id => {
    setTareas(tareas.filter(t => t.id != id));
  }

  return (
    <>
      <Header />
      <div className='lista-container'>
        <section className='form-section'>
          <Formulario onAgregar={agregar} />
        </section>
        <section className='lista-section'>
          {tareas.map((tarea, index) => 
            <Tarea key={index} id={tarea.id} texto={tarea.texto} onEliminar={eliminar} />
          )}
        </section>
      </div>
    </>
  )
}