import ProductList from "./components/ProductList"
import Cart from "./components/Cart"
import { Routes, Route } from "react-router";
import "./App.css"

const App = () => {
  return (
   
      <Routes>
        <Route path='/' element={<ProductList />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
   
  )
}

export default App
