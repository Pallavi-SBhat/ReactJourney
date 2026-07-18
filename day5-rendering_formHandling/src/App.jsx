import React from 'react'
import {useState} from'react';

const App = () => {
  console.log("rendering");

  const [count , setCount] = useState(0);
 const [user, setUser] = useState({
  name:"AMAN"
 });



  return (
    <div>
      <h1>Hello</h1>
      <h1>Count is {count}</h1>
      <h1>Name is {user.name}</h1>
      <button 
      onClick={()=>setCount(count+1)}>
        Increment
        </button>
      <button 
      onClick={()=>setUser({name:"BAMAN"})}>
        change Name
        </button>
    </div>
  )
}

export default App
