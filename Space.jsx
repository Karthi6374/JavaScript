import React, { useState } from 'react'
function Space(){
    const[input,setInput]=useState("")
    const[output,setOutput]=useState()

    function Trim(){
     if(input.includes(" "))   {
        setOutput(input.trim(" "))
     }else{
        setOutput(input)
     }
    }

  return (
    <div>
      <input type='text'onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={Trim}>submit</button>
      {output}
    </div>
  )
}


export default Space;
