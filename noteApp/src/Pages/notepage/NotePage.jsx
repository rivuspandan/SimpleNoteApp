import './NotePage.css'

export function NotePage(){
    return(
        <>
            <div className="noteHeading">
                <h1>Example Note Heading</h1>
                <p>Last edited on: 10/12/2025</p>
            </div>

            <div className="note">
                <textarea name="" id="" value='something'></textarea>
            </div>
        </>
    )
}