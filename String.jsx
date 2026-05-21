import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function String() {
const [input, setInput] = useState("")
const [output, setOutput] = useState()
const navigate= useNavigate()

function handleString(){
    setOutput(input[input.length-1])
navigate("/click")
}



  return (
    <div>
        <input type='text' onChange={(e) => setInput(e.target.value)} ></input>
      <button onClick={handleString}>click</button>

        {output}
        
      
    </div>
  )
}

export default String
