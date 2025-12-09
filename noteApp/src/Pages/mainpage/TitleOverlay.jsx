
import './TitleOverlay.css'

export function TitleOverlay({setShowModal}) {
    

    return (
        <div className="overlay">
            <div className="modal">
                <h2>Add a title</h2>
                <input type="text" placeholder='title'  />
                <div className="actions">
                    <button className='doneBtn'
                            
                    >Done</button>
                    <button className='cancelBtn' onClick={() => { setShowModal(false) }}>Cancel</button>
                </div>
            </div>
        </div>
    )
}