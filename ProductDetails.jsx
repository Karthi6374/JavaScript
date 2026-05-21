import React from 'react'
import { useParams } from 'react-router-dom'

function ProductDetails() {
    const{name}=useParams();
  return (
    <div>
      <h1>Product Name:{name}</h1>
    </div>
  );
}

export default ProductDetails

