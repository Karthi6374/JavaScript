import React from 'react'
import {Link} from 'react-router-dom'
function Students() {
  return (
    <div>
      <h2>Students list</h2>
      <ul>
        <li>
          <Link to="/student/1">Student 1</Link>
        </li>
        <li>
          <Link to="/student/2">Student 2</Link>
        </li>
      </ul>
    </div>
  );
}

export default Students
