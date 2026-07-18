import React, { useRef, useState } from 'react'

const Form = () => {
console.log("from Rendering")
const[products,setProducts]=useState({});

const formRef = useRef({});

    const handleSubmit = (e) => {
        e.preventDefault();
       let obj={
        pName:formRef.current.name.value,
        price:formRef.current.price.value,
        category: formRef.current.category.value,
        image:formRef.current.image.value
    }
    setProducts(obj);
    };

  return (
    <div className="w-80 h-screen">
        <form onSubmit={handleSubmit} className="flex p-6 rounded bg-white flex-col gap-4">


            <input
            ref={(e)=>formRef.current.name=e}
        //   onChange={(e)=>setFormData({...formData,name:e.target.value})}
                className="p-2 border border-gray-400 rounded"
                type="text"
                placeholder="Enter your name"
            />

            <input
            ref={(e)=>formRef.current.price=e}
        //   onChange={(e)=>setFormData({...formData,price:Number(e.target.value)})}   
                className="p-2 border border-gray-400 rounded"
                type="text"
                placeholder="Enter price"
            />
            
            <span>Select Category</span>
            <select  ref={(e)=>formRef.current.category=e} className="p-2 border border-gray-400 rounded">
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="other">Other</option>
            </select>

            <input
            ref={(e)=>formRef.current.image=e}
            // onChange={(e)=>setFormData({...formData,image:e.target.value})}
            className="p-2 border border-gray-400 rounded"
            type="text" 
            placeholder="image url" />

            <button
             className="p-2 bg-blue-500 text-white rounded " type="submit">CREATE</button>
        </form>

        <div>
            <h1>{products.pName}</h1>
            <h1>{products.price}</h1>
            <h1>{products.category}</h1>
            <h1>{products.image}</h1>
        </div>
      
    </div>
  )
}

export default Form;
