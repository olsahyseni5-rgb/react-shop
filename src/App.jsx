import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"



function App() {
  return (
    <div className='flex min-h-screen flex-col bg-slate-50 text-slate-900'>
      <h1>Navbar</h1>
      <Routes>
        <Route path='/' element={<Home />} />
                <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register />} />
                <Route path='/cart' element={<Cart/>}/>
        <Route path='/products' element={<Products />} />
        


      </Routes>
    </div>
  )
}

export default App