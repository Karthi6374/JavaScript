import React from 'react'
import { Link } from 'react-router-dom'

function Product() {
  return (
    <div>
       <h1>Product Cards</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            border: "1px solid black",
            padding: "20px",
            width: "150px"
          }}
        >
          <h3>Mobile</h3>

          <Link to="/products/mobile">
            <button>View</button>
          </Link>
        </div>

        <div
          style={{
            border: "1px solid black",
            padding: "20px",
            width: "150px"
          }}
        >
          <h3>Laptop</h3>

          <Link to="/products/laptop">
            <button>View</button>
          </Link>
        </div>

        <div
          style={{
            border: "1px solid black",
            padding: "20px",
            width: "150px"
          }}
        >
          <h3>Watch</h3>

          <Link to="/products/watch">
            <button>View</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Product
