import "./Hero.css"
import { useNavigate } from 'react-router-dom'
function MyNotes() {
        const router = useNavigate();
    return ( 
        <div className="container p-2">
            <img src="MyNote.png" className="p-2 noteimg"/>
            <div className="row mb-5  my-notes">
                <div className="col notetxt">
                    <h1 className="fs-1 fw-bold my-note">My Notes</h1>
                    <h1 className="fw-bold">Your new AI note taker</h1>
                </div>
                <div className="col notebtn herobtn2 align-self-end d-flex justify-content-center">
                    <p onClick={() => {
                        router("/auth")
                        }}><button type="button" class="btn fw-semibold btn-primary">Sign Up Free</button></p>
                </div>
            </div>
            <div className="row">
                <video src="my-notes.mp4" width="100%" height="auto" autoPlay muted loop className="video-note"></video>
            </div>
        </div>
     );
}

export default MyNotes;