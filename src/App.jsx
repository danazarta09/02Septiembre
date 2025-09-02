import { useState } from 'react';
import './App.css';

const ToDo = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleOnChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleOnClick = () => {
    if (inputValue.trim() === "") return; // Evitar tareas vacías
    setTodos([...todos, { text: inputValue, done: false }]); // ahora cada tarea es un objeto
    setInputValue("");
  };

  const handleDelete = (index) => {
    const updateTodos = todos.filter((todo, i) => i !== index);
    setTodos(updateTodos);
  };

  const toggleDone = (index) => {
    const updateTodos = todos.map((todo, i) =>
      i === index ? { ...todo, done: !todo.done } : todo
    );
    setTodos(updateTodos);
  };

  return (
    <div className='container'>
      <h2>LISTA DE TAREAS</h2>
      <div className='container__input'>
        <input 
          type="text" 
          value={inputValue} 
          onChange={handleOnChange} 
        />
        <button className='btn-add' onClick={handleOnClick}>Añadir</button>
      </div>

      <ul>
        {todos.length > 0 ? (
          todos.map((todo, index) => (
            <li 
              key={index} 
              className={todo.done ? "done" : ""}
              onClick={() => toggleDone(index)} 
            >
              {todo.done ? "✔ " : "○ "} {todo.text}
              <button 
                className='btn-delete' 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleDelete(index); 
                }}
              >
                Eliminar
              </button>
              <button 
                className='btn-delete' 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleDelete(index); 
                }}
              >
               Editar
              </button>
            </li>
          ))
        ) : (
          <p>No hay tareas aún</p>
        )}
      </ul>
      
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <ToDo />
    </div>
  );
}

export default App;