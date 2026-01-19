import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import './Notes.css'

export function Notes({ noteArray , setNoteArray }) {
    const navigate = useNavigate();

    const deleteNote = async (noteIdToDelete)=>{
        setNoteArray((prev)=>{
           return prev.filter(note => note.id !== noteIdToDelete)
        });

        try{
            await axios.delete(`/api/delete/${noteIdToDelete}`)
        }catch(err){
            console.error(err)
        }
    }
    return (
        <div className="bigNoteContainer">
            {noteArray.map((note) => {
                const goToNote = () => {
                    navigate(`/note/${note.id}`);
                }
                
                return (
                    <div className="smallNoteContainer" key={note.id} >
                        <h2 onClick={goToNote}>{note.title}</h2>
                        <div className="flexContainer">
                            <p>last edited on: {note.date}</p>
                            <div className="iconContainer">
                                <i onClick={goToNote} className="fa-solid fa-pencil" title='edit the note'></i>
                                <i onClick={()=>deleteNote(note.id)} className="fa-regular fa-trash-can" title='good luck with this button'></i>
                            </div>

                        </div>
                    </div>
                )
            })}
        </div>
    )
}