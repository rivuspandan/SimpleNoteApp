import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import { MainPage } from './Pages/mainpage/MainPage';
import { NotePage } from './Pages/notepage/NotePage';
import './App.css'

function App() {
  const [showModal,setShowModal] = useState(false);
  const [noteArray , setNoteArray] = useState([{
    id: 1,
    title: 'Example Note Heading',
    date: '9/12/2025',
    text: 'something'
  },
  {
    id: 2,
    title: 'Example Note Heading',
    date: '9/12/2025',
    text: 'something crazier'
  },
  {
    id: 3,
    title: 'Example Note Heading',
    date: '9/12/2025',
    text:'even crazier shit'
  }]);
  return (
    <>
      <Routes>
        <Route path='/' element={<MainPage showModal={showModal} setShowModal={setShowModal} noteArray={noteArray} setNoteArray={setNoteArray}/>}></Route>
        <Route path='/note/:noteId' element={<NotePage noteArray={noteArray} />}></Route>
      </Routes>  
    </>
  )
}

export default App


//note to self: all the components of mainpage are in /Pages/mainpage folder
// all the components are then used in MainPage.jsx which is routed as home page here