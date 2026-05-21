import React, { useState } from 'react'

function Slice() {
    const[input,setInput]=useState("")
    const[output,setOutput]=useState()

    function work(){
        setOutput(input.slice(5,))
    }
  return (
    <div>
    <input type='text'placeholder='give a sentence'onChange={(e)=>setInput(e.target.value)}/>
    <button onClick={work}>clear</button>
    {output}
    </div>
  )
}

export default Slice
