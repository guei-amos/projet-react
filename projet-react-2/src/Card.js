import React from 'react'
import Name from './Name'
import Image from './Image'
import Price from './Price'
import Description from './Description'
import product from './product'

function Card() {
  return (
    <div>
            <Name name={product.name}/>
            <Image image={product.image}/>
            <Price price={product.price}/>  
            <Description description={product.description}/>
    </div>
  )
}

export default Card
