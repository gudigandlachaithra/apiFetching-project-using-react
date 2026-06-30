import React,{useEffect,useState} from 'react';
import './App.css';

const App = () => {
  const [products,setProducts] = useState([]);
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((data)=>setProducts(data));
  },[])
  return (
    <div>
      <div className="products-container">
        <div className="title">Products List</div>
          <div className='products-grid'>
            {
              products.map((product)=>(
                <div className="product-card" key={product.id}>
                  <img className="product-image" src={product.image} />
                  <h3 className="product-title">{product.title}</h3>
                  <h3 className="product-price">{product.price} /-</h3>
                  <h4 className="product-rating">⭐{product.rating.rate}</h4>
                </div>
              ))
            }
        </div>
      </div>
    </div>
  )
}

export default App