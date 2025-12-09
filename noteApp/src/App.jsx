import { useState } from 'react'
import { Header } from './Pages/mainpage/header'
import { TitleOverlay } from './Pages/mainpage/TitleOverlay'
import { Notes } from './Pages/mainpage/Notes';
import './App.css'

function App() {
  const [showModal,setShowModal] = useState(false);
  
  return (
    <>
      <Header setShowModal={setShowModal} />

      {showModal && (
        <TitleOverlay setShowModal={setShowModal}/>
      ) }

      <Notes />

    </>
  )
}

export default App
