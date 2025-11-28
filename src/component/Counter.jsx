import React from 'react'
import { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [count, setCount] = useState(0)
    const increase = () => {
        setCount(count + 1)
    }
    const decrease = () => {
        setCount(count - 1)
    }
    const reset = () => {
        setCount(0)
    }

  return (
    <div className='Counter'>
        <h1>Counter react app</h1>
        <h2>{count}</h2>
        <button onClick={increase}>Increase</button>
        <button onClick={reset}>Reset</button>
        <button onClick={decrease}>Decrease</button>
        
    </div>
  )
}

export default Counter