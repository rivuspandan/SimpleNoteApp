import { TitleOverlay } from "./TitleOverlay";
import { Header } from "./header";
import { Notes } from "./Notes";

export function MainPage({showModal, setShowModal , setNoteArray , noteArray }){
    return(
        <>
            <Header setShowModal={setShowModal}/>
            {showModal && <TitleOverlay setShowModal={setShowModal} setNoteArray={setNoteArray}/>}            
            <Notes noteArray={noteArray} setNoteArray={setNoteArray} />
        </>
    )
}