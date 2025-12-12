import './header.css'

export function Header({setShowModal}) {
    return (
        <div className="headerContainer">
            <h1>Your Notes</h1>
            <button onClick={() => { setShowModal(true) }}
            >Create New</button>
        </div>
    )
}