import { useState } from 'react'
import './App.css'
import HeaderComponent from './Header'
import BookList from './BookList'
import Modal from './Modal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
     <HeaderComponent />
     <BookList /> 
     <button onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>
      <Modal isOpen={isModalOpen} 
         onClose={() => setIsModalOpen(false)} 
         title= 'Acccesible Modal'>
        <h1>Modal Message</h1>
        <p>You have three series of books to pick from for your pleasure!</p>
      </Modal>  
    </>
  )
}

export default App
