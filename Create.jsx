import React from 'react'

function Create() {
  return (
    <div>
        <form onSubmit={Create}>
        <input type='text' name='username' onChange={Create}/>
        <input type='text' name='email'  onChange={Create}/>
        <select name="departmennt" onChange={Create}>
        <option value="1">CSE</option>
        <option value="2">ECE</option>
        <option value="3">EEE</option>
        <option value="4">MECH</option>
        </select>
        <input type='Radio' name='Gender' value='male' onChange={Create}/>
        <label>Male</label>
        <input type='Radio' name='gender' value='Female' onChange={Create}/>
        <label>Female</label>
       </form>

       
      
    </div>
  )
}

export default Create
