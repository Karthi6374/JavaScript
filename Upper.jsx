import React, { useState } from 'react'


function Upper() {
    const[input,setInput]=useState("")
    const[output,setOutput]=useState()
    function Change(){
        const result=
        input.charAt(0).toUpperCase()+input.slice(1)
    setOutput(result)
    }
    
  return (
    <div>
      <input type='text'onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={Change}>click</button>
      {output}
    </div>
  )
}

export default Upper
