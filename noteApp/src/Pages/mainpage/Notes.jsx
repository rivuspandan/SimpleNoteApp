import './Notes.css'

export function Notes({ noteArray }) {
    return (
        <div className="bigNoteContainer">
            {noteArray.map((note) => {
                return (
                    <div className="smallNoteContainer" key={note.id} >
                        <h2>{note.title}</h2>
                        <div className="flexContainer">
                            <p>last edited on: {note.date}</p>
                            <div className="iconContainer">
                                <i className="fa-solid fa-pencil" title='edit the note'></i>
                                <i className="fa-regular fa-trash-can" title='good luck with this button'></i>
                            </div>

                        </div>
                    </div>
                )
            })}
        </div>
    )
}