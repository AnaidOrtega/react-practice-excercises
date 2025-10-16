import { useMemo, useState } from 'react'

export const useOnOff = () => {
  const [state, setState] = useState('off')

  const handlers = useMemo(
    () => ({
      on: () => {
        console.log('On')
        setState('on')
      },
      off: () => {
        console.log('Off')
        setState('off')
      },
      toggle: () => {
        console.log('Toggle')
        setState((s) => (s === 'on' ? 'off' : 'on'))
      },
    }),
    [],
  )

  return [state, handlers]
}
