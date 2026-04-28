import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  const getMessage = () => {
    if (count === 0) {
      return 'Button not clicked yet'
    } else {
      return `You clicked the button ${count} time${count > 1 ? 's' : ''}`
    }
  }

  return (
    <div className="app">
      <div className="card">
        <h1>useState and useEffect</h1>
        <p className="text">
          `useState` is used to store and update the counter value.
        </p>
        <p className="text">
          `useEffect` is used to update the message and browser tab title whenever
          the count changes.
        </p>

        <h2>Count: {count}</h2>
        <p className="message">{getMessage()}</p>

        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>Increase</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App
