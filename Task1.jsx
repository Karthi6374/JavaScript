import React, { useState } from 'react'

function Task1() {
    const[input,setInput]=useState(["mango","kiwi","apple","litchi"])
    const[output,setOutput]=useState([])
    function find(){
        const result=input.filter((item)=>!item.includes("a"))
                          .map((item)=>item.toUpperCase())
        
    
     setOutput(result)}
   
  return (
    <div>
        <button onClick={find}>click</button>
      {output.map((item,index)=>(<h2 key={index}>{item}</h2>))}
    </div>
  )
}

export default Task1
