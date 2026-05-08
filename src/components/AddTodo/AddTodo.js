import React from "react";
import FilterTodo from "../FilterTodo/FilterTodo";
import TodoList from "../TodoList/TodoList";
import './AddTodo.scss';

function AddTodo({ todoName, setTodoName, todoArr, setTodoArr, filter, setFilter, editText, setEditText, editId, setEditId }) {

    const addTodoArr = (name) => {
        if (name.trim() !== '') {
            setTodoArr([
                ...todoArr,
                {
                    name: name,
                    id: Date.now(),
                    isActive: false,
                    isDelete: false,
                    isCompleted: false,
                },
            ]);
            setTodoName('')
        }
    }
    return (
        <section className="addTodo">
            <div className="container">
                <div className="addTodo__wrapper">
                    <div className="addTodo__in">
                        <input onChange={(e) => setTodoName(e.target.value)}
                            value={todoName}
                            placeholder="Введите..."
                            className="addTodo__in_input" type="text" />
                        <button onClick={() => {
                            addTodoArr(todoName)
                        }} className="addTodo__in_btn">
                            <svg
                                width="26"
                                height="25"
                                viewBox="0 0 26 25"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <rect
                                    width="24.5458"
                                    height="24"
                                    transform="translate(0.913025 0.59552)"
                                    fill="#AAAAAA"
                                />
                                <path
                                    d="M7.04948 12.5955H19.3224"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M13.1859 18.5955L13.1859 6.59552"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                <TodoList 
                  todoArr={todoArr} setTodoArr={setTodoArr} 
                  filter={filter} editId={editId} setEditId={setEditId}
                  editText={editText} setEditText={setEditText}/>
                <FilterTodo filter={filter} setFilter={setFilter}/>

            </div>
        </section>

    )
}

export default AddTodo