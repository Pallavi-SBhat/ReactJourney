import React from 'react'

const App = () => {
  return (
    <div className="h-screen flex flex-col gap-4 w-60">
      <div className="flex flex-col gap-4 w-60 items-center justify-center h-screen">
        <form  className="flex flex-col gap-4 w-60 border border-black- p-4 rounded">
          <input type="text" placeholder='Enter Account Name' />
          <input type="text" placeholder='Enter Account Holder Email' />
          <input type="text" placeholder='Enter Account Number' />
          <input type="text" placeholder='Enter Account IFSC Code' />
          <input type="text" placeholder='Enter Account Branch' />
          <input type="text" placeholder='Enter Account Balance' />
          <button>Submit</button>
        </form>
      </div>   
    </div>
  )
}

export default App
