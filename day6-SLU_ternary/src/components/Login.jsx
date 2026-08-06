import React,{useState} from 'react'

const Login = ({setToggle}) => {
      const [formData,setFormData] = useState({
        emial:"",password:""
      })
      const[user,setUser] = useState([])

    let handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        setUser([...user,formData])
        setFormData({email:"",password:""})
    }

  return (
    <div className="bg-white w-90 p-6 rounded-xl flex flex-col gap-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" action="">
        <h1>Login</h1>
        <input 
        required
       value={formData.email || ''}
        onChange={handleChange} 
        className="p-2 border border-gray-400 rounded"
        name="email"
        type="text" placeholder='Enter your email' />

        <input 
        required
        value={formData.password || ''}
        onChange={handleChange} 
        className="p-2 border border-gray-400 rounded"
        name="password"
        autoComplete="current-password"
        type="password" placeholder='Enter your password' />


        <button className="bg-blue-500 text-white p-2 rounded">Login</button>
    </form>
    <p>Didn't have an account? <span  onClick={()=>{setToggle(prev=>!prev)}} className="text-blue-500 cursor-pointer">Register</span></p>
    </div>
  )
}

export default Login
