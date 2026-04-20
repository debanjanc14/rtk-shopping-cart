import React from 'react'
import Navbar from "./Navbar"
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/ShopCart/ProductSlice'
import { addToCart } from '../features/ShopCart/CartSlice'

const ProductList = () => {

  const {items: products, status} = useSelector((state)=> state.products)
  const dispatch = useDispatch()

// const [products, setProducts] = useState([])

  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     const res = await fetch("https://fakestoreapi.com/products")
  //     const data = await res.json()
  //     console.log(data)
  //     setProducts(data)
  //   }
  //   fetchProducts()
  // }, [])

  useEffect(()=> {
    if(status==="idle"){
      dispatch(fetchProducts())
    }
  }, [status])

  if(status==="loading") return <p>Loading products</p>
  if(status ==="failed") return <p>Failed to load Products..please try again</p>

  return (
    <>
      <Navbar />
      <div className="product-list">
        {products.length > 0 &&
          products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />
              <h2>{product.title.substring(0, 15)}</h2>
              <p>Price : ${product.price}</p>
              <button onClick={()=> dispatch(addToCart(product))}>add to cart</button>
            </div>
          ))
        }

      </div>
    </>
  )
}

export default ProductList
