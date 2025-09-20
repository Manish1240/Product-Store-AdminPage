import React from 'react'
import Navbar from './components/Navbar';
import { Routes,Route } from 'react-router-dom'
import CreatePage from './pages/CreatePage'
import ProductsPage from './pages/ProductsPage';
import EditProductModal from './pages/EditProductModal';
import { Toaster } from 'react-hot-toast';
function App() {
  return (
  
    <>

    <Navbar></Navbar>
     <Toaster position="top-center" reverseOrder={false} />
    <Routes>
      <Route path='/' element={<ProductsPage />}></Route>
      <Route path='/create' element={<CreatePage />}></Route>
      <Route path='/products' element={<ProductsPage />}></Route>
      <Route path='/edit' element={<EditProductModal />}></Route>
    </Routes>
   

    </>
  )
}

export default App