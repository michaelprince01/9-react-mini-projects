import { useState } from 'react';
import '../styles/todo.css';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (input.trim() === '') return;
    setTodos((todos) => {
      return todos.concat({
        id: crypto.randomUUID(),
        text: input,
        completed: false,
      });
    });

    setInput('');
  };

  const removeTodo = (id) => {
    setTodos((todos) => todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((todos) =>
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  return (
    <div className='container'>
      <input
        type='text'
        placeholder='New Todo...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>

      <ul className='todos-list'>
        {todos.map(({ id, text, completed }) => (
          <li className='todo' key={id}>
            <span
              onClick={() => toggleTodo(id)}
              style={{
                textDecoration: completed ? 'line-through' : 'none',
                color: completed ? 'gray' : 'initial',
                cursor: 'pointer',
              }}
            >
              {text}
            </span>

            <button className='close' onClick={() => removeTodo(id)}>
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Todo;
