import React, { useState, useEffect } from 'react'
import ProductList from './ProductList';

export default function App() {
    const[products, setProducts] =useState([]);
    useEffect(() => {
        fetch('https://dummyjson.com/products')
        .then(response=>response.json())
        .then((data)=>{
            setProducts(data.products);
        })
        .catch((error)=>{
 console.error('Error fetching products:', error);
        });

    }, []);
  return (

    <div className="App">
      <h1>Products Listing-2500030085</h1>
      {products.length === 0 ? (
        <p>No products available.</p>) : 
      (<ProductList products={products} />)
}
    </div>
  );
}