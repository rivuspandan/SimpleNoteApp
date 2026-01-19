import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import { MainPage } from './Pages/mainpage/MainPage';
import { NotePage } from './Pages/notepage/NotePage';
import axios from 'axios';
import './App.css'

function App() {
  const [showModal, setShowModal] = useState(false);
  const [noteArray, setNoteArray] = useState([{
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
    text: 'even crazier shit'
  }]);

  const loadNotes = async () => {
    try {
      const { data: response } = await axios.get('/api/notes');

      console.log(response.message);
      console.log(response.notes);
      
      var responseNotes = response.notes;
      responseNotes.map((eachNote)=>{
        setNoteArray(prev=>[...prev, eachNote]);
      });
      

    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadNotes();
  }, [])


  return (
    <>
      <Routes>
        <Route path='/' element={<MainPage showModal={showModal} setShowModal={setShowModal} noteArray={noteArray} setNoteArray={setNoteArray} />}></Route>
        <Route path='/note/:noteId' element={<NotePage noteArray={noteArray} />}></Route>
      </Routes>
    </>
  )
}

export default App


//note to self: all the components of mainpage are in /Pages/mainpage folder
// all the components are then used in MainPage.jsx which is routed as home page here