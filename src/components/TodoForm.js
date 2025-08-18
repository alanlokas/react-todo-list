import React from 'react';

function TodoForm({ addTodo }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const text = e.target.elements.todo.value;
        if (text.trim() !== '') {
          addTodo(text);
          e.target.elements.todo.value = '';
        }
      }}
    >
      <input type="text" name="todo" />
      <button type="submit">Add Todo</button>
    </form>
  );
}

export default TodoForm;
