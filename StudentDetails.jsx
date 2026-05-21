import React from 'react'
import { useParams } from 'react-router-dom'

function StudentDetails() {
    const{id}=useParams();
  return (
    <div>
      <h2>Student id:{id}</h2>
    </div>
  );
}

export default StudentDetails
