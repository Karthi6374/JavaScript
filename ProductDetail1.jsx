import React from 'react'
import { useLocation, useParams } from 'react-router-dom'

function ProductDetail1() {
    const {id}=useParams();
    const location=useLocation();
  return (
    <div>
      <h1>ProductId:{id}</h1>
      <h1>Price:{location.state.price}</h1>
      <h1>Brand:{location.state.brand}</h1>
    </div>
  )
}

export default ProductDetail1
