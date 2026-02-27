import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BooksList from './pages/BooksList'
import Header from './components/Header'
import Footer from './components/Footer'
import BookCreate from './pages/BookCreate'
import BookDetails from './pages/BookDetails'
import BookEdit from './pages/BookEdit'
import BookTypeList from './pages/BookTypeList'
import BookTypeCreate from './pages/BookTypeCreate'
import AuthorList from './pages/AuthorList'
import AuthorCreate from './pages/AuthorCreate'
import Login from './pages/Login'

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>

      <Route path='/' element={<BooksList/>}/>

      <Route path='/book-create/' element={<BookCreate/>}/>

      <Route path='/login/' element={<Login/>}/>

      <Route path='/book-details/:uuid/' element={<BookDetails/>}/>

      <Route path='/book-edit/:uuid/' element={<BookEdit/>}/>

      <Route path='/book-types/' element={<BookTypeList/>}/>

      <Route path='/book-types-create/' element={<BookTypeCreate/>}/>

      <Route path='/authors/' element={<AuthorList/>}/>

      <Route path='/authors-create/' element={<AuthorCreate/>}/>



    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App