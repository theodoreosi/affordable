

import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Products from './components/Products'
import Hero from './components/Hero'
import Footer from './components/Footer'


const App = () => {
   const [search,setSearch] = useState([""])
  const[products,setProducts] = useState([]);
  const[error,setError]  = useState(false);
  const [loading,setLoading] = useState(true);
 

 useEffect(function(){
  fetchProducts()
 },[]) //[] dependencies control the rate at which the function would be fired

 //fileter the products you get from the api by what they typed
 const filteredProducts = products.filter(function(pro){
    return pro.title.includes(search) || pro.description.includes(search)
 });
  //a function that sends request to the server
 const fetchProducts = ()=>{
   fetch("https://dummyjson.com/products")
  .then(function(response){
    return response.json();
  })
  .then(function(data){
    setProducts(data.products);
    setError(false);
    setLoading(false)
  })
  .catch(function(error){
    setError(true);
    setProducts([])
    setLoading(false)
    
  })
 }

  return (
    <>
      <Header/>
      <main>
        <Hero setSearch={setSearch}/>
        <Products products={filteredProducts} error={error} loading={loading}/>
      </main>
      <Footer/>
    </>
  )
}

export default App