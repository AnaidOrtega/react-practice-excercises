import React, { memo } from 'react'
import { Button } from '../../common/Button'

const TodoList = memo(({ todos, handleDeleteTodo }) => {
  console.log('Renders todo!!...')
  return (
    <div>
      {todos.length ? (
        <ul className="list-group">
          {todos.map((todo) => (
            <li
              key={todo}
              class="list-group-item d-flex justify-content-between align-items-center"
            >
              {todo}
              <Button onClick={handleDeleteTodo}>X</Button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="alert alert-dark">No items available...</div>
      )}
    </div>
  )
})

export default TodoList
