import { createContext, useState } from 'react'

const ThemeContext = createContext()

const ThemeContextProvider = ({ children }) => {
  const [someValue, setSomeValue] = useState('light')

  return (
    <ThemeContext.Provider value={{ someValue, setSomeValue }}>
      {children}
    </ThemeContext.Provider>
  )
}

export { ThemeContext, ThemeContextProvider }
