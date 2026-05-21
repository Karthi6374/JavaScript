import React from 'react'
import { useParams } from 'react-router-dom'

function CourseDetails() {
    const{CourseName,Trainer}=useParams();
  return (
    <div>
      <h1>Course:{CourseName}</h1>
      <h1>Trainer:{Trainer}</h1>
    </div>
  );
}

export default CourseDetails
