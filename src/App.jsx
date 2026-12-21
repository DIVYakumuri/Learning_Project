import './App.css'
import Navbar from './navbar'
import Product from './Product'

function App() {
  

  return (
    <>
    <h1>Welcome to Our website</h1>
    <Navbar/>
    <Product name="hat" price="200"/>
    <Product name="Bottle" price ="600"/>
    <Product name="teddy" price="1000"/>
    </>
  )
}

export default App
