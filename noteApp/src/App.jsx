import { useState } from 'react'
import { Header } from './Pages/mainpage/header'
import { TitleOverlay } from './Pages/mainpage/TitleOverlay'
import { Notes } from './Pages/mainpage/Notes';
import './App.css'

function App() {
  const [showModal,setShowModal] = useState(false);
  const [noteArray , setNoteArray] = useState([{
    id: crypto.randomUUID(),
    title: 'Example Note Heading',
    date: '9/12/2025'
  },
  {
    id: crypto.randomUUID(),
    title: 'Example Note Heading',
    date: '9/12/2025'
  },
  {
    id: crypto.randomUUID(),
    title: 'Example Note Heading',
    date: '9/12/2025'
  }]);
  return (
    <>
      <Header setShowModal={setShowModal} />

      {showModal && (
        <TitleOverlay setShowModal={setShowModal}/>
      ) }

      <Notes noteArray={noteArray} setNoteArray={setNoteArray} />

    </>
  )
}

export default App
