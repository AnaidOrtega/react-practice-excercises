import { useMemo, useState } from 'react'

export const useInput = () => {
  const [state, setState] = useState('')

  const handlers = useMemo(
    () => ({
      handleInputChange: (e) => {
        console.log('Handle Change')
        setState(e.target.value)
      },
      resetInput: () => {
        console.log('Reset State')
        setState('')
      },
    }),
    [],
  )

  return [state, handlers]
}
