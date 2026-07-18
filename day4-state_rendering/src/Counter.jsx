import React from 'react'
import { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)
console.log("Counter rendered....")
  return (
    <div>
      <h1>Count is {count}</h1>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
       onClick={() => 
        {
            setCount((prev)=> prev+1);
            setCount((prev)=> prev+1);
            setCount((prev)=> prev+1);

        }}>
        Increment
      </button>
    </div>
  )
}

export default Counter
