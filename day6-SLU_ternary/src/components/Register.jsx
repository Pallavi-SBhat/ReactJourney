import React,{useState} from 'react'

const Register = ({setToggle,setUser}) => {

    const [formData,setFormData] = useState({
        name:"Aman",
        email:"a@gami.com",
        password:"HITHU",
        image:""
    })
 

    let handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
       setUser((prev)=>[...prev,formData])
       setFormData({
        name:"",
        email:"",
        password:""
       })
    }

  return (
    <div className="bg-white w-90 p-6 rounded-xl flex flex-col gap-4">
      <form className="flex flex-col gap-4" action="" onSubmit={handleSubmit}>
        <h1>Register</h1>
        <input
        required
        value={formData.name}
         onChange={handleChange}
         className="p-2 border border-gray-400 rounded"
        name="name" type="text" placeholder='Enter your Name' />

        <input
        required    
        value={formData.email}
         onChange={handleChange}
         className="p-2 border border-gray-400 rounded"
        name="email" type="text" placeholder='Enter your email' />

        <input
        required
        value={formData.password}
         onChange={handleChange}
         className="p-2 border border-gray-400 rounded"
        name="password" type="password" placeholder='Enter your password' />

        <input
        required
        value={formData.image}
         onChange={handleChange}
         className="p-2 border border-gray-400 rounded"
        name="image" type="url" placeholder='Enter your image URL' />



        <button className="bg-blue-500 text-white p-2 rounded">Register</button>
    </form>
    <p>Already have an account? <span onClick={()=>{setToggle(prev=>!prev)}} className="text-blue-500 cursor-pointer">Login</span></p>
    </div>
  )
}

export default Register
