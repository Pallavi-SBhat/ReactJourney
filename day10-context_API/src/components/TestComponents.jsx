import React, { useState } from 'react'
import Comp3 from './Comp3'
import Comp1 from './Comp1'
import Comp2 from './Comp2'
import Comp4 from './Comp4'

const TestComponents = () => {

    const[data,setData]=useState("hey this is Central data");
  return (
    <div>
      <h1>ALL components</h1>
      <Comp1/>
      <Comp2/>
      <Comp3/>
      <Comp4/>
    </div>
  )
}

export default TestComponents
