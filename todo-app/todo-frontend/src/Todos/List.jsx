import React from 'react';
import Todo from './Todo';

const TodoList = ({ todos, deleteTodo, completeTodo }) => {
  return (
    <>
      {todos
        .map((todo) => (
          <Todo
            key={todo._id || todo.text}
            todo={todo}
            deleteTodo={deleteTodo}
            completeTodo={completeTodo}
          />
        ))
        .reduce((acc, cur, idx) => (idx === 0 ? [cur] : [...acc, <hr key={`hr-${idx}`} />, cur]), [])}
    </>
  );
};

export default TodoList;
