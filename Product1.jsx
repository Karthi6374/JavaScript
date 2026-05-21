import React from 'react'
import { useNavigate } from 'react-router-dom';

function Product1() {
    const Navigate=useNavigate();

    function goToProduct(){
        Navigate("/product/1",{
            state:{
                price:60000,
                brand:"Samsung"
            }
        });
    }
  return (
    <div>
      <button onClick={goToProduct}>
        view Product
      </button>
    </div>
  );
}

export default Product1
