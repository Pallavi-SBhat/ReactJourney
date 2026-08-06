import About from "./About";

let App=()=>{
  return (
    <div>
      <h1>Hello, World!</h1>
      <h2>Welcome to React</h2>
      <h3>This is my first React App.</h3>
       {/* <About element={<h1>Hello About</h1> } /> */}
      {/* <About width="300" name="Raghav" age={90} element={<h1>hello</h1>}> */}
      <About width="300"  element={<h1>hello</h1>}> 
      <h1>HELLO</h1>
      </About>
    {/* {About("Raghav")} */}
    </div>
  )
}
export default App;