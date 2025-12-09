import { useState } from 'react'
import { Header } from './Pages/mainpage/header'
import { TitleOverlay } from './Pages/mainpage/TitleOverlay'
import { Notes } from './Pages/mainpage/Notes';
import './App.css'

function App() {
  const [showModal,setShowModal] = useState(false);
  const [noteArray , setNoteArray] = useState([{
    id: 1,
    title: 'Example Note Heading',
    date: '9/12/2025'
  },
  {
    id: 2,
    title: 'Example Note Heading',
    date: '9/12/2025'
  },
  {
    id: 3,
    title: 'Example Note Heading',
    date: '9/12/2025'
  }]);
  return (
    <>
      <Header setShowModal={setShowModal} />

      {showModal && (
        <TitleOverlay setShowModal={setShowModal} setNoteArray={setNoteArray}/>
      ) }

      <Notes noteArray={noteArray} />

    </>
  )
}

export default App
