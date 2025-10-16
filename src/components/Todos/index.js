import React, { useCallback, useMemo, useState } from 'react'
import TodoList from './TodoList'
import { Card } from '../common/Card'
import { Button } from '../common/Button'

const Todos = () => {
  const [todos, setTodos] = useState([])
  const [search, setSearch] = useState('')
  const [newTodo, setNewTodo] = useState('')

  const handleSearchChange = (e) => {
    const { value } = e.target
    setSearch(value)
  }

  const handleTodoChange = (e) => {
    const { value } = e.target
    setNewTodo(value)
  }

  const filterTodos = useMemo(() => {
    console.log('filtering todos...')
    const newTodos = todos.filter((todo) =>
      todo.toLowerCase().includes(search.toLocaleLowerCase()),
    )
    return newTodos
  }, [search, todos])

  const handleAddTodo = () => {
    console.log('Adding todo...')
    const newTodos = [...todos, newTodo]
    setTodos(newTodos)
    setNewTodo('')
  }

  const handleDeleteTodo = useCallback(
    (id) => {
      const newTodos = todos.filter((todo) => todo.id !== id)
      setTodos(newTodos)
    },
    [todos],
  )

  return (
    <Card title="Todo List">
      <input
        className="form-control"
        placeholder="Search todos..."
        onChange={handleSearchChange}
      />
      <input
        className="form-control"
        onChange={handleTodoChange}
        placeholder="Add new todo..."
      />
      <Button onClick={handleAddTodo}>Add Todo</Button>
      <TodoList todos={filterTodos} handleDeleteTodo={handleDeleteTodo} />
    </Card>
  )
}

export default Todos
