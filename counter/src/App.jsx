import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // state variable
  // coumt is a number that starts at 0
  // setCount is how you change the count variable
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount(count + 1)
    // or u can do this!:
    // setCount(prev => prev + 1) -> prevents batched updates
  }

  function decreaseCount() {
    setCount(count - 1)
  }

  function resetCount() {
    setCount(0)
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick = {increaseCount}>Click to increase</button>

      <button onClick={decreaseCount}>
        Click to decrease
      </button>

      <button onClick={resetCount}>
        Click to reset
      </button>
    </>
  )
}

export default App
