import React from 'react';

function TodoItem({ todo, removeTodo, updateTodo }) {
  return (
    <li>
      <input
        type="text"
        value={todo.text}
        onChange={(e) => updateTodo(todo.id, e.target.value)}
      />
      <button onClick={() => removeTodo(todo.id)}>Remove</button>
    </li>
  );
}

export default TodoItem;
