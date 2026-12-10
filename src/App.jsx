import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Register from "./pages/Register"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"





function App() {
  return (
    <div className='flex min-h-screen flex-col bg-slate-50 text-slate-900'>
      <h1>Navbar</h1>
      <Routes>
        <Route path='/' element={<Home />} />
                <Route path='/Login' element={<Login/>}/>
        <Route path='/Register' element={<Register />} />
                <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Products' element={<Products />} />
        <Route path='/NotFound' element={<NotFound />} />

        


      </Routes>
    </div>
  )
}

export default App