import React, { useState } from 'react'

function Occur() {
    const[input,setInput]=useState("")
    const[output,setOutput]=useState(0)
   function check(){
    let total=0
    for(let i=0;i<input.length;i++){
        if(input[i]==="a"){
            total++
        }
    }
    setOutput(total)
   }
     return (
    <div>
      <input type='text'onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={check}>check</button>
       {output}
    </div>
  )
}

export default Occur
