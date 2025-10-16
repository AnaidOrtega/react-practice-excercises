import React, { useState, useMemo } from 'react'
import { Card } from '../common/Card'
import { Button } from '../common/Button'

const SumCalculator = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5])

  const calculateSum = () => {
    console.log('Calculating sum...')
    console.log(Math.floor(Math.random() * 10))
    return numbers.reduce((acc, num) => acc + num, 0)
  }

  // Memoized sum calculation
  const totalSum = useMemo(calculateSum, [numbers])

  const addRandomNumber = () => {
    setNumbers([...numbers, Math.floor(Math.random() * 10)])
  }

  return (
    <Card title="Sum Calculator">
      <p>Numbers: {numbers.join(', ')}</p>
      <div className="alert alert-dark">
        <p>Total Sum: {totalSum}</p>
      </div>
      <Button onClick={addRandomNumber}>Add Random Number</Button>
    </Card>
  )
}

export default SumCalculator
