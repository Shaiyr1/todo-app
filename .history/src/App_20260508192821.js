import React, { useEffect, useState } from 'react';
import AddTodo from './components/AddTodo/AddTodo';
import './App.css';

function App() {
  const [todoName, setTodoName] = useState("");
  const [todoArr, setTodoArr] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all");
  const [editText, setEditText] = useState("");
  const [editId, setEditId] = useState(null);

  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoArr));
  }, [todoArr]);


  return (
    <>
      <AddTodo 
        todoName={todoName} setTodoName={setTodoName} 
        todoArr={todoArr} setTodoArr={setTodoArr} 
        filter={filter} setFilter={setFilter}
        editId={editId} setEditId={setEditId}
        editText={editText} setEditText={setEditText}
      />
    </>
  )
}

export default App;
