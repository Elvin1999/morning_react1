import React from 'react'

import "./ProductItem.css";

export default function ProductItem({product}) {
    return (
        <div>
            <h1 >ID : {product.id}</h1>
            <h1 className='title'>Title : {product.title}</h1>
            <h1>Price : ${product.price}</h1>
        </div>
    )
}
