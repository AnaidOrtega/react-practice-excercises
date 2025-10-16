import { useState } from 'react'

const useFetch = ({ url }) => {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    console.log('Entered')
    try {
      const response = await fetch(url)
      const results = await response.json()

      if (!response.ok) {
        console.log('Response on !ok: ', response)
      }

      setData(results)
      console.log('-> Results:', results)
    } catch (error) {
      console.log('Error in catch: ', error)
      setError(error.message)
    }
  }

  return {
    fetchData,
    data,
  }
}

export default useFetch
