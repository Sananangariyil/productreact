import React, { useEffect, useState } from 'react'
import { Row,Col } from 'react-bootstrap';
import Display from './Display';

function Home() {
    const [product, setProduct] = useState([])

  const fetchdata = async () => {
    const result = await fetch("https://dummyjson.com/products")
    console.log(result,"rtyu");
    result.json().then(data=>
    setProduct(data.products))
  }
  console.log(product);
  
  useEffect(() => 
    fetchdata,[])
  return (
   
    <div className='bg-dark p-3'>
      <h1 className='text-light'>PRODUCTS</h1>

      <Row>
        {product.map((a) => (
          <Col
              key={a.id} sm={6} md={4} lg={4}>
              <Display data={a}/>
          </Col>
        ))}
      </Row>
    
    </div>
  )
}

export default  Home