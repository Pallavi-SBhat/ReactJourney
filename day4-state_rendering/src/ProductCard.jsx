import React from 'react'

const ProductCard = ({product,del}) => {
 
  return (
    <div className="p-2 border-2 rounded flex flex-col gap-4 w-50">
        <div className="w-40">
            <img className="w-full" src={product.image} alt={product.title} />
    </div>
    <div>  
<h2 className="font-semibold">
    {product.title.substring(0,10)}
</h2>
<h2 className="text-xs ">{product.price.toFixed(2)}</h2>
<h2 className="text-green-600">{product.category}</h2>    </div>
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={()=>del(product.id)}>Delete</button>
    
    </div>
  )
}

export default ProductCard
