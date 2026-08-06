import React,{useState} from 'react'
import Login from './components/UserCard'
import Register from './components/register'
import UserCard from './components/UserCard'

const App = () => {

  const[user,setUser] = useState([])
  const[toggle,setToggle] = useState(false);

  return (
    <div className="bg-gray-300 h-screen flex ">
      <div className="flex flex-col gap-4">
      {toggle ?(
        user.map((elem,index)=><UserCard key={index} user={elem}/>)
      )
      :(<Register setUser={setUser} setToggle={setToggle}/>)
      }
      </div>
      
    </div>
  )
}

export default App
