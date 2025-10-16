import React from 'react'
import { Card } from '../common/Card'
import { Button } from '../common/Button'
import { useOnOff } from './hooks/useOnOff'
import { useInput } from './hooks/useInput'
import './index.scss'

const CustomHooks = () => {
  const [toggleState, { on, off, toggle }] = useOnOff()
  const [inputState, { handleInputChange, resetInput }] = useInput()

  return (
    <Card title="Custom Hooks Usage">
      <div>State: {toggleState}</div>
      <div className="buttons-view">
        <Button type="button" onClick={on}>
          Turn On
        </Button>
        <Button type="button" onClick={off}>
          Turn Off
        </Button>
        <Button type="button" onClick={toggle}>
          Toggle
        </Button>
      </div>
      <div className="input-view">
        <label htmlFor="randomWord">Random Word</label>
        <input
          type="text"
          id="randomWord"
          className="form-control"
          onChange={handleInputChange}
          value={inputState}
        />
        <Button type="button" onClick={resetInput}>
          Reset Input
        </Button>
      </div>
    </Card>
  )
}

export default CustomHooks
