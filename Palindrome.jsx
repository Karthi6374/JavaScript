import React, { useState } from 'react'

function Palindrome() {
    const[input,setInput]=useState("")
    const[output,setOutput]=useState("")
    function run(){
        let rev=''
        for(let i=input.length-1;i>=0;i--){
            rev=rev+input[i]

            if(input===rev){
                setOutput("palindrome")
            }
            else{
                setOutput("not a palindrome")
            }
        }

    
    }
  return (
    <div>
     <input type='text'onChange={(e)=>setInput(e.target.value)}/>
     <button onClick={run}>check</button>
     {output}
    </div>
  )
}

export default Palindrome
