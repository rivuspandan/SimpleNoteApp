import { useState } from 'react'
import { Header } from './Pages/mainpage/header'
import { TitleOverlay } from './Pages/mainpage/TitleOverlay'
import './App.css'

function App() {
  const [showModal,setShowModal] = useState(false)

  const canClick = ()=>{
    console.log('yeah works')
  }

  const deleteWorks = () =>{
    console.log('can delete')
  }

  return (
    <>
      <Header setShowModal={setShowModal} />

      {showModal && (
        <TitleOverlay setShowModal={setShowModal}/>
      ) }

      <div className="bigNoteContainer">

        <div className="smallNoteContainer"  >
          <h2 onClick={canClick}>Example Note Heading</h2>
          <div className="flexContainer">
            <p>last edited on: 8/12/2025</p>
            <div className="iconContainer">
              <i className="fa-solid fa-pencil" title='edit the note'></i>
              <i className="fa-regular fa-trash-can" onClick={deleteWorks} title='good luck with this button'></i>
            </div>

          </div>
        </div>

        <div className="smallNoteContainer">
          <h2>Example Note Heading</h2>
          <div className="flexContainer">
            <p>last edited on: 8/12/2025</p>
            <div className="iconContainer">
              <i class="fa-solid fa-pencil"></i>
              <i class="fa-regular fa-trash-can"></i>
            </div>

          </div>
        </div>

        <div className="smallNoteContainer">
          <h2>Example Note Heading</h2>
          <div className="flexContainer">
            <p>last edited on: 8/12/2025</p>
            <div className="iconContainer">
              <i class="fa-solid fa-pencil"></i>
              <i class="fa-regular fa-trash-can"></i>
            </div>

          </div>
        </div>

        <div className="smallNoteContainer">
          <h2>Example Note Heading</h2>
          <div className="flexContainer">
            <p>last edited on: 8/12/2025</p>
            <div className="iconContainer">
              <i class="fa-solid fa-pencil"></i>
              <i class="fa-regular fa-trash-can"></i>
            </div>

          </div>
        </div>

      </div>

    </>
  )
}

export default App
