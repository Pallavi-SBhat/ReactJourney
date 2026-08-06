import React from 'react'
import Form from './components/form'
import ReactHookForm from './components/ReactHookForm';

const App = () => {
  console.log("app rendering");
  return (
    <div className=" h-screen bg-gray-200 p-5 w-full">
      {/* <Form/> */}
      <ReactHookForm/>
    </div>
  )
}

export default App
