import { useState } from 'react'
import { Header } from './Pages/mainpage/header'
import { TitleOverlay } from './Pages/mainpage/TitleOverlay'
import { Routes, Route } from 'react-router';
import { Notes } from './Pages/mainpage/Notes';
import { MainPage } from './Pages/mainpage/MainPage';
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
      <Routes>
        <Route path='/' element={<MainPage showModal={showModal} setShowModal={setShowModal} noteArray={noteArray} setNoteArray={setNoteArray}/>}></Route>
      </Routes>
      
    </>
  )
}

export default App
