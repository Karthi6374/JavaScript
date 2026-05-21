import React, { useState } from 'react'
function Change(){
const[input,setInput]=useState("")
const[output,setOutput]=useState("")
function Modify(){
  if(input.includes("he")){
 setOutput(input.replace("he","she"))
}
else{
  setOutput("not found")
}

//else statement work aagala enanu kekanum!!! 
}

  return (
    <div>
      <input type='text'placeholder='type words'onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={Modify}>submit</button>
      {output}
    </div>
  )

}
export default Change;
