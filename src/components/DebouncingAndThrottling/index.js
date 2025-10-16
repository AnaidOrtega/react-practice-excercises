import { useEffect, useState } from 'react'
import { Card } from '../common/Card'

const DebouncingAndThrottling = () => {
  const [inputValue, setInputValue] = useState('')
  const [debouncedValue, setDebouncedValue] = useState('')

  const getPokemons = async () => {
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/ditto')
      const results = await response.json()

      console.log(results)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    // Set up the debounce
    const handler = setTimeout(() => {
      setDebouncedValue(inputValue)
      getPokemons()
    }, 300) // Adjust the delay as needed (300ms in this case)

    // Clean up the timeout if the value changes before the delay is over
    return () => {
      clearTimeout(handler)
    }
  }, [inputValue]) // Only trigger the effect when inputValue changes

  return (
    <Card title="Debouncing and Throttling">
      <input
        type="text"
        className="form-control"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type something..."
      />
      <div className="alert alert-dark">
        <p>Debounced Value: {debouncedValue}</p>
      </div>
    </Card>
  )
}

export default DebouncingAndThrottling
