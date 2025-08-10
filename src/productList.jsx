 import React, { useState } from 'react'
import Card from './card'

function ProductList({ list }) {
  let [selectedCard, setSelectedCard] = useState(null)

  const viewCard = (product) => {
    setSelectedCard(product)
  }

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-center text-4xl font-serif text-blue-800 mb-10 tracking-wide">
        Product Details
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {list.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-blue-100 hover:shadow-xl transform transition hover:-translate-y-2"
          >
            {/* Product Image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-56 object-contain bg-blue-50 p-4"
            />

            {/* Product Info */}
            <div className="p-6 flex flex-col justify-between h-full">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                {product.title}
              </h3>
              <p className="text-blue-500 font-medium mb-4">${product.price}</p>

              <button
                className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors duration-200 shadow-md"
                onClick={() => viewCard(product)}
              >
                View Details
              </button>

              {selectedCard?.id === product.id && (
                <div className="mt-6">
                  <Card
                    id={product.id}
                    title={product.title}
                    image={product.image}
                    category={product.category}
                    price={product.price}
                    description={product.description}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList
