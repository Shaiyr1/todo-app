import './TodoList.scss';
import editIcon from '../assets/icons/pencil.png';
import saveIcon from '../assets/icons/check.png';

function TodoList({ todoArr, setTodoArr, filter, editText, setEditText, editId, setEditId }) {



  const add = (id) => {
    setTodoArr(
      todoArr.map((item) =>
        item.id === id
          ? { ...item, isActive: !item.isActive }
          : item
      )
    );

  };

  const deleted = (id) => {
    setTodoArr(todoArr.filter((item) => item.id !== id));
  };

  const filteredTodo = todoArr.filter((item) => {
    if (filter === "active") return !item.isActive;
    if (filter === "done") return item.isActive;
    return true;
  });

  const emptyText = {
    all: "Здесь будут ваши задачи!",
    active: "Здесь будут ваши активные задачи!",
    done: "Здесь будут ваши выполненные задачи!",
  };


  const starEdit = (item) => {
    setEditId(item.id);
    setEditText(item.name);
  }

  const editTodo = (id) => {
    setTodoArr(
      todoArr.map((item) =>
        item.id === id
          ? { ...item, name: editText }
          : item
      )
    );
    setEditId(null);
    setEditText("");
  }

  return (
    <>
      <section className="todoList">
        <ul className="todoList__ul">
          {filteredTodo.length === 0 ? (
            <p className="todoList__ul-text">{emptyText[filter]}</p>
          ) : (

            filteredTodo.map((item) => {
              return (
                <li
                  key={item.id}
                  className={`todoList__li ${item.isActive ? "active" : ""}`}
                >
                  {editId === item.id ? (
                    <>
                      <input className='todoList__li-input' type="text" value={editText} onChange={(e) => setEditText(e.target.value)} />
                      <div className='todoList__li-block'>
                        <button className='todoList__li-btn' onClick={() => editTodo(item.id)}><img className='todoList__li-img' src={saveIcon} alt="icon"/></button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className='todoList__li-text'>{item.name}</span>
                      <div className='todoList__li-block'>
                        <button className='todoList__li-btn' onClick={() => starEdit(item)}> <img className='todoList__li-img' src={editIcon} alt="icon" /></button> 
                        
                      </div>
                      <div className="todoList__btns">
                        <button onClick={() => add(item.id)} className="todoList__right">
                          <span className="todoList__right-text">
                            Сделано
                          </span>
                          {item.isActive ? "✘" : "✔"}
                        </button>
                        <button onClick={() => deleted(item.id)} className="todoList__x">
                          <span className='todoList__x-delete'>Удалить</span> ✖
                        </button>
                      </div>
                    </>
                  )}
                </li>
              );
            })
          )}
        </ul>
      </section>
    </>
  );
}

export default TodoList;
