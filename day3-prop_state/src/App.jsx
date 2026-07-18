import React,{useState} from 'react';
// import Contact from './components/Contact';
// import something,{One,Two} from './test';
// import Footer from './components/Footer';
// import Hero from './components/Hero';
// import Navbar from './components/Navbar';


const App = () => {
  let [count,setCount]=useState(0);
  console.log(count);

  let [flag,setFlag]=useState(false);
  console.log(flag);

// something();
// One();
// Two();
// let count=0;
// let btn=document.querySelector('#btn');
// btn.addEventListener('click',()=>{
//   count++;

// })

  return (
    <div>
    <h1>Count is - {count}</h1>
    <button onClick={() => {
      setCount(count+1);
      }}>
        Increment
      </button>

      <button onClick={() => {
        setFlag(true);
      }}>
        Change boolean
      </button>
            
    </div>
  )
};

export default App
