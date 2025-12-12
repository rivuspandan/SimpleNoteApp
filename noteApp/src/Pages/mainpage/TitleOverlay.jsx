import { useState } from 'react';
import './TitleOverlay.css'

export function TitleOverlay({setShowModal, setNoteArray}) {
    const [title , setTitle] = useState(" ");
    const storeValue = (event)=>{
        setTitle(event.target.value)
        
    }
    
    const makeNote = ()=>{
        const newNote = {
            id: crypto.randomUUID(),
            title: title,
            date: '9/12/2025',
            text: ''
        }
        setNoteArray(prev => [...prev , newNote]);
        setShowModal(false);
    }

    return (
        <div className="overlay">
            <div className="modal">
                <h2>Add a title</h2>
                <input type="text" placeholder='title' onChange={storeValue} />
                <div className="actions">
                    <button className='doneBtn'
                            onClick = {makeNote}
                    >Done</button>
                    <button className='cancelBtn' onClick={() => { setShowModal(false) }}>Cancel</button>
                </div>
            </div>
        </div>
    )
}