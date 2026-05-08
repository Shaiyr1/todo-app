import React from 'react';
import './FilterTodo.scss';

function FilterTodo({ filter, setFilter }) {
    return (
        <section className='filterTodo'>
            <div className='filterTodo__buttons'>
                <button className='filterTodo__btn filterTodo__btn-all' onClick={() => setFilter("all")}>Все</button>
                <button className='filterTodo__btn filterTodo__btn-active' onClick={() => setFilter("active")}>Активное</button>
                <button className='filterTodo__btn filterTodo__btn-complete' onClick={() => setFilter("done")}>Выполненные</button>
            </div>
        </section>
    )
}

export default FilterTodo
