import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { items } from './Data'
import Product from './Product'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ProductDetails = ({ cart, setCart }) => {
  const { id } = useParams()

  const [product, setProduct] = useState({})
  const [relatedProducts, setRelatedProducts] = useState([])

  useEffect(() => {
    const singleProduct = items.find((item) => item.id == id)
    setProduct(singleProduct)

    if (singleProduct) {
      const related = items.filter(
        (item) =>
          item.category === singleProduct.category && item.id != singleProduct.id
      )
      setRelatedProducts(related)
    }
  }, [id])

  const addToCart = (id, price, title, description, imgSrc) => {
    const obj = { id, price, title, description, imgSrc }
    setCart([...cart, obj])

    toast.success('Item added to cart', {
      position: 'top-right',
      autoClose: 1500,
      theme: 'dark',
    })
  }

  return (
    <>
      <ToastContainer />

      <div className="container con my-5">
        <div className="img text-center">
          <img src={product.imgSrc} alt={product.title} />
        </div>

        <div className="text-center">
          <h1 className="card-title">{product.title}</h1>
          <p className="card-text">{product.description}</p>

          <button className="btn btn-primary mx-3">
            {product.price} ₹
          </button>

          <button
            onClick={() =>
              addToCart(
                product.id,
                product.price,
                product.title,
                product.description,
                product.imgSrc
              )
            }
            className="btn btn-warning"
          >
            Add To Cart
          </button>
        </div>
      </div>

      <h1 className="text-center">Related Products</h1>
      <Product items={relatedProducts} cart={cart} setCart={setCart} />
    </>
  )
}

export default ProductDetails