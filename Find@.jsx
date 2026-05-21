import { logDOM } from '@testing-library/dom';
import React, { useState } from 'react'
function Find(){
 const [Input,setInput]=useState("");
 const [Output,setOutput]=useState();

    function place(){
        if(Input.includes("@")){
                 setOutput("valid email")
        }
        else{
            setOutput("invalid")
        }
       
        
    }
  return (
    <div>
      <input type='text'onChange={(e)=>setInput(e.target.value)}/>
     <button onClick={place}>search</button>
     {Output}
    </div>
  )
}


export default Find
