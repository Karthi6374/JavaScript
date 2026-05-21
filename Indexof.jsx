import React, { useState } from 'react'

function Indexof() {
    const[input,setInput]=useState("")
    const[output,setOutput]=useState("")

    function  check(){
        setOutput(input.indexOf("a"))
    }
  return (
    <div>
      <input type='text'onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={check}>search</button>
      {output}
    </div>
  )
}

export default Indexof
