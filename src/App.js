import { useState, useEffect } from "react";
import './App.css';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(()=>{
    const storageTodos = JSON.parse(localStorage.getItem('todos'));
    if(storageTodos && storageTodos.length>0){
      setTodos(storageTodos);
    }   
  },[])

  useEffect(()=>{
    localStorage.setItem('todos', JSON.stringify(todos));
  },[todos]);

  function addTodo(text){
    const newTodo = {
      id: Date.now(),
      text: text
    };
    setTodos([...todos, newTodo]);
  }

  function removeTodo(id){
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function updateTodo(id, text){
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, text: text };
      }
      return todo;
    });
    setTodos(newTodos);
  }

  return (
    <div>
      <h1>TODO List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} removeTodo={removeTodo} updateTodo={updateTodo} />
    </div>
  );
}

export default App;
