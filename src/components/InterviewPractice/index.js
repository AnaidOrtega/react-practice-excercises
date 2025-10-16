import React, { useContext, useEffect, useState } from 'react'
import { Card } from '../common/Card'
import useFetch from '../CustomHooks/hooks/useFetch'
import { ThemeContext } from '../Context'

/* {
    method: 'POST',
    data: JSON.stringify({})
} */

const InterviewPractice = () => {
  const { someValue } = useContext(ThemeContext)

  const [query, setQuery] = useState('')
  const { fetchData } = useFetch({
    url: 'http://localhost:3001/user',
  })

  const handleQuery = (e) => {
    setQuery(e.target.value)
  }

  const getData = async () => {
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/ditto')
      const results = await response.json()

      console.log('-> Results: ', results)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const timeOutHanlder = setTimeout(() => {
      getData()
    }, 3000)

    return () => clearTimeout(timeOutHanlder)
  }, [query])

  return (
    <Card title="Interview Practice">
      <h3>Fetch Syntax</h3>
      <h3>Debouncing</h3>
      <input placeholder="write something..." onChange={handleQuery} />
      <button onClick={() => fetchData()}>Make fetch!!!</button>
      <h1>{someValue}</h1>
    </Card>
  )
}

export default InterviewPractice
