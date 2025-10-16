import React, { useEffect, useState } from 'react'
import { Card } from '../common/Card'
import { Button } from '../common/Button'
import './index.scss'

/**
 * Still in progress
 */

const EMPTY = ''

const CELLS = [
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
]

const TURNS = {
  X: 'X',
  O: 'O',
}

const ROW_SIZE = 3

const TicTacToe = () => {
  const [cells, setCells] = useState(CELLS)
  const [turn, setTurn] = useState(TURNS.X)
  const [winner, setWinner] = useState(null)

  const isCellTaken = (value) => value !== ''
  const toggleTurn = () =>
    setTurn((oldTurn) => (oldTurn === TURNS.X ? TURNS.O : TURNS.X))

  const handleClickCell = ({ value, cIndex, rIndex }) => {
    if (isCellTaken(value)) return

    setCells((oldState) => {
      const newCells = [...oldState]
      newCells[rIndex][cIndex] = turn
      return newCells
    })

    toggleTurn()
  }

  const hanldeReset = () => {
    setCells([
      [EMPTY, EMPTY, EMPTY],
      [EMPTY, EMPTY, EMPTY],
      [EMPTY, EMPTY, EMPTY],
    ])
    setWinner(null)
  }

  const findDiagonalWinner = () => {
    console.log('Find diagonal')
    const target = cells[0][0]
    const cell1 = cells[1][1]
    const cell2 = cells[2][2]

    if (target === '') return

    if (cell1 === target && cell2 === target) {
      setWinner(target)
    }
  }

  const findSecondDiagonalWinner = () => {
    console.log('Find second diagonal')
    let target = cells[0][ROW_SIZE - 1]
    let targetCount = 1

    if (target === '') return

    for (let i = ROW_SIZE - 2; i < ROW_SIZE; i++) {
      for (let j = ROW_SIZE - 2; j >= 0; j--) {
        if (cells[i][j] === target) {
          targetCount = targetCount + 1
        }
      }
    }

    if (targetCount === 3) {
      setWinner(target)
    }
  }

  const handleRowCell = () => {
    console.log('Find row')
    for (let i = 0; i < ROW_SIZE; i++) {
      const target = cells[i][0]
      let countCheck = 1

      if (target === '') continue

      for (let j = 1; j < ROW_SIZE; j++) {
        if (cells[i][j] === target) {
          countCheck = countCheck + 1
        }
      }

      if (countCheck === 3) {
        setWinner(target)
      }
    }
  }

  const handleColumnCell = () => {
    console.log('Find column')
    for (let i = 0; i < ROW_SIZE; i++) {
      const target = cells[i][0]
      let countCheck = 1

      if (target === '') continue

      for (let j = 0; j < ROW_SIZE; j++) {
        if (cells[j][i] === target) {
          countCheck = countCheck + 1
        }
      }

      if (countCheck === 3) {
        setWinner(target)
      }
    }
  }

  useEffect(() => {
    if (!winner) {
      findDiagonalWinner()
      findSecondDiagonalWinner()
      handleRowCell()
      handleColumnCell()
    }
  }, [cells])

  return (
    <Card title="Tic Tac Toe">
      {winner && <h3>Winner: {winner}</h3>}
      <div className="ttt-container">
        {cells.map((row, rIndex) => (
          <div className="ttt-container__row" key={`r-${rIndex}`}>
            {row.map((cell, cIndex) => (
              <span
                key={`c-${cIndex}`}
                className="ttt-container__row__cell"
                onClick={() => handleClickCell({ value: cell, cIndex, rIndex })}
              >
                {TURNS[cell]}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Button onClick={hanldeReset}>Reset</Button>
    </Card>
  )
}

export default TicTacToe
