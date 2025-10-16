import React, { Profiler } from 'react'

import Counter from './components/Counter'
import SumCalculator from './components/SumCalculator'
import Todos from './components/Todos'
import DebouncingAndThrottling from './components/DebouncingAndThrottling'
import VirtualizedList from './components/VirtualizedList'
import TicTacToe from './components/TicTacToe'
import ErrorCases from './components/ErrorCases'
import AbortCalls from './components/AbortCalls'
import CustomHooks from './components/CustomHooks'
import { ThemeContextProvider } from './components/Context'

function App() {
  const onRenderCallback = (
    // id, // the "id" prop of the Profiler tree that has just committed
    phase, // either "mount" (if the tree just mounted) or "update" (if it re-rendered)
    actualDuration, // time spent rendering the committed update
    baseDuration, // estimated time to render the entire subtree without memoization
    // startTime, // when React began rendering this update
    // commitTime, // when React committed this update
    // interactions, // the Set of interactions belonging to this update
  ) => {
    //console.log('Profiler ID:', id)
    console.log('Phase:', phase)
    console.log('Actual Duration:', actualDuration)
    console.log('Base Duration:', baseDuration)
    // console.log('Start Time:', startTime)
    // console.log('Commit Time:', commitTime)
    // console.log('Interactions:', interactions)
  }

  return (
    <div className="container d-flex flex-column gap-4 my-4">
      <ThemeContextProvider>
        <Counter />
        <SumCalculator />
        <Profiler id="todos" onRender={onRenderCallback}>
          <Todos />
        </Profiler>
        <DebouncingAndThrottling />
        <VirtualizedList />
        <TicTacToe />
        <ErrorCases />
        <AbortCalls />
        <CustomHooks />
      </ThemeContextProvider>
    </div>
  )
}

export default App
