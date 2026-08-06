// import React from 'react'
// import Contact from './components/Contact.jsx'
// import About from './components/About.jsx'
// import Card from './components/Card.jsx'

// const Web = () => {

//     let arr=[2,3,4,5,6,7,8,9,10,11,2,13,7,15,8,17,4,19,2]
//   return (
//     <div className="h-screen grid grid-cols-2">
//         <h1>Web Page</h1>
//         {
//             arr.map((elem,index)=>{
//                 return <Card key={index} />
//             })
//         }
//       <About />
//       <Contact />
//     </div>
//   )
// }

// export default Web
// import React, { useState } from 'react'

// const Web = () => {

//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//   return (
//     <div className="flex flex-col gap-4 w-60">
//       <input 
//       onChange={(e)=>setName(e.target.value)}
//       className="border border-gray-300 p-2"
//        type="text" placeholder='Enter Name' />

//       <input 
//       onChange={(e)=>setEmail(e.target.value)}
//        className="border border-gray-300 p-2" 
//        type="text" placeholder='Enter Email' />

//       <input 
//       onChange={(e)=>setPassword(e.target.value)}
//        className="border border-gray-300 p-2" 
//        type="text" placeholder='Enter Password' />

//       <button className="bg-blue-500 text-white p-2 rounded">Submit</button>
//       <h1>this is name : {name}</h1>
//       <h1>this is email: {email}</h1>
//       <h1>this is password: {password}</h1>
//     </div>
//   )
// }

// export default Web

import React, { useState } from 'react'

const Web = () => {

   const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:""
   })
   console.log(formData)

   const handleChange = (e) => {
     let {name,value} = e.target;
     setFormData({...formData,[name]:value})
   }

  return (
    <div className="flex flex-col gap-4 w-60">
      <input 
      name="name"
      onChange={handleChange}
      className="border border-gray-300 p-2"
       type="text" placeholder='Enter Name' />

      <input 
      name ="email"
      onChange={handleChange}
       className="border border-gray-300 p-2" 
       type="text" placeholder='Enter Email' />

      <input 
      name="password"
      onChange={handleChange}
             className="border border-gray-300 p-2" 
       type="text" placeholder='Enter Password' />

      <button className="bg-blue-500 text-white p-2 rounded">Submit</button>
      <h1>this is name : {formData.name}</h1>
      <h1>this is email: {formData.email}</h1>
      <h1>this is password: {formData.password}</h1>
      
    </div>
  )
}

export default Web

