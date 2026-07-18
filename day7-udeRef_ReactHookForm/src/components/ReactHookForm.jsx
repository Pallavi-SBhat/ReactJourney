import React from 'react'
import {useForm} from "react-hook-form"

const ReactHookForm = () => {
console.log("RHF Rendering....")
let {
    register,
    handleSubmit,
    reset,
    formState:{errors},
}=useForm();

const formSubmit=(data)=>{
    console.log(data)
    reset();
}


   return (
    <div className="w-80 h-screen">
        <form onSubmit={handleSubmit(formSubmit)} className="flex p-6 rounded bg-white flex-col gap-4">
            <input
            {...register("ProductName")}
                className="p-2 border border-gray-400 rounded"
                type="text"
                placeholder="Enter your name"
            />

            <input
            {...register("ProductPrice")}
                className="p-2 border border-gray-400 rounded"
                type="text"
                placeholder="Enter price"
            />
            
            <span>Select Category</span>
            <select  {...register("Category")}
 className="p-2 border border-gray-400 rounded">
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="other">Other</option>
            </select>

            <input
            {...register("ProductImage")}
            className="p-2 border border-gray-400 rounded"
            type="text" 
            placeholder="image url" />

            <button
             className="p-2 bg-blue-500 text-white rounded " type="submit">CREATE</button>
        </form>      
    </div>
  )
}

export default ReactHookForm
