import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react';
import axios from 'axios';
import './NotePage.css'

export function NotePage({noteArray }){
    const navigate = useNavigate();
    const {noteId} = useParams();
    const [showSave , setShowSave] = useState(false);
    const [text,setText] = useState('');
    //find the note of a specific id
    var toBeDisplayedNoteObject = noteArray.find((note)=>{
        return String(note.id) === (noteId)
    })
    console.log(toBeDisplayedNoteObject);

    const goBack = ()=>{
        navigate('/')
    }

    //show the save button when change is made and save the change in text variable
    const handleText = (event)=>{
        setText(event.target.value);
        setShowSave(true);
    }

    //updating the text when save button is clicked
    const saveNote = async ()=>{
    
        try{
            await axios.patch(`/api/updateNote/${toBeDisplayedNoteObject.id}`, {text:text})
        }catch(err){
            console.error(err);
        }
    }


    return(
        <>
            <div className="actionContainer">
                <button className='backBtn'
                    onClick={goBack}>Back</button>
                {showSave && <i className="fa-solid fa-circle-check" onClick={saveNote}></i>}
            </div>
            <div className="noteHeading">
                <h1>{toBeDisplayedNoteObject.title}</h1>
                <p>Last edited on: {toBeDisplayedNoteObject.date}</p>
            </div>
            
            <div className="note">
                <textarea defaultValue={toBeDisplayedNoteObject.text} onChange={handleText}></textarea>
            </div>
        </>
    )
}