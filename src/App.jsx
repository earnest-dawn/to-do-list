import "./App.css";
import { useState,useEffect } from 'react'



export default function App() {
  const [taskInput, setTaskInput] = useState("");
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("my-todos");
  return savedTodos ? JSON.parse(savedTodos) : [
    { id: 1, text: "Your tasks will appear here...", completed: true }
  ];
});
  const [error, setError] = useState("");

  const addTask = () => {
    if (taskInput.trim() === "") {
      setError("You must write something!");
      setTimeout(() => setError(""), 3000); 
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: taskInput,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setTaskInput(""); 
    setError("");
  };
  useEffect(() => {
    localStorage.setItem("my-todos", JSON.stringify(todos));
  }, [todos]);
  const toggleTask = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTask = (e, id) => {
    e.stopPropagation(); 
    setTodos(todos.filter(todo => todo.id !== id));
  };

  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <>
      <div className="container">
        <div className="to-do-app">
          <div className="to-do-list">
            <h2>
              To-Do List 
              <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </h2>
            
            <div className="input-row">
              <input 
                type="text" 
                placeholder="Add your text" 
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="add-btn" onClick={addTask}>Add</button>
            </div>

            {error && <div className="error-msg">{error}</div>}
            
            <ul className="to-dos">
              {todos.map((todo) => (
                <li 
                  key={todo.id} 
                  className={todo.completed ? 'checked' : ''}
                  onClick={() => toggleTask(todo.id)}
                >
                  {todo.text}
                  <button 
                    className="delete-btn" 
                    onClick={(e) => deleteTask(e, todo.id)}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}