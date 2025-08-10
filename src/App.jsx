import { use, useEffect, useState } from 'react'
import ProductList from './productList'
import Filter from './filter'
import './App.css'

function App() {

  //create state for fetch the product 
  const [products, setProducts] = useState([])
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(products => setProducts(products))
      .catch(err => console.error(err));

  }, [])


  // for display all product
  const [showList, setShowList] = useState(false)
  const showListing = () => {
    setShowList(true)
  }


  // listing by category
  const [categoryList, setCategoryListing] = useState(false)
  const showCategoryListing = () => {
    setCategoryListing(true)
  }


  // hook for creating card
  const [card, setCardContent] = useState(false)
  const productCardShow = () => {
    setCardContent(true)
  }


  // to clear the content
  const setClear = () => {
    setShowList("")
    setCategoryListing("")
  }



  return (
    <>

      <div className="bg-white border-t border-blue-100 shadow-sm p-6">
        <div className="flex flex-wrap gap-4 justify-center sm:justify-between max-w-5xl mx-auto mb-6">
          <button
            className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-500 transition-colors duration-200"
            onClick={showListing}
          >
            List All Products
          </button>

          <button
            className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-500 transition-colors duration-200"
            onClick={showCategoryListing}
          >
            List By Category
          </button>

          <button
            className="bg-red-500 text-white px-5 py-2 rounded-lg shadow-md hover:bg-red-400 transition-colors duration-200"
            onClick={setClear}
          >
            Clear
          </button>
        </div>

        {/* Conditional rendering for listing */}
        {showList && <ProductList list={products} />}

        {/* Conditional rendering for category listing */}
        {categoryList && <Filter cat={products} />}
      </div>

    </>
  )
}

export default App
