import React, { useContext, useEffect, useRef, useState} from 'react';
import NoteContext from '../context/notes/NoteContext';
import NotesItem from './NotesItem';
import Addnote from './Addnote'
import { useNavigate } from "react-router-dom";


const Notes = (props) => {
    const context = useContext(NoteContext)
    const {notes, getNotes, editNote  } = context;
    const navigate = useNavigate();
    
    useEffect(() =>{
        // console.log("Token:", localStorage.getItem('token'));
       
        
        if(localStorage.getItem('token')){
            getNotes()
        }else{
            navigate("/login");
        }
        // eslint-disable-next-line
    },[])

    
    const ref = useRef(null)
    const refClose = useRef(null)
    const [note, setNote] = useState({eid : "", etitle: "", edescription:"", etag: ""})

    const updateNote =(currentNote) =>{
        ref.current.click();
        setNote({eid : currentNote._id, etitle :currentNote.title, edescription : currentNote.description, etag : currentNote.tag})
        
    }
    const handleClick = (e) =>{
        // console.log("updating note....", note)
        // e.preventDefault();  cooment bcoz we using refClose 
        editNote(note.eid, note.etitle, note.edescription, note.etag)
        refClose.current.click();
        // console.log(note.eid);
         props.showAlert("Updated Succesfully", "success")

    }
    const onChange = (e) =>{
        setNote({...note, [e.target.name]: e.target.value})
    }
    return (
        <>
       <Addnote showAlert={props.showAlert}/>

        <button ref={ref}  type="button" className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
            Launch demo modal
        </button>

        <div className="modal fade" id="exampleModal" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">Edit Note</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                        {/* <span aria-hidden="true">&times;</span> */}
                        </button>
                    </div>
                    <div className="modal-body">
                       
                        <form>
                            <div className="mb-3">
                                <label htmlFor="title" className="form-label">Title</label>
                                <input type="text" className="form-control" value={note.etitle} id="etitle" name="etitle"  onChange={onChange} minLength={5} required/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <input type="text" className="form-control" value={note.edescription} id="edescription" name="edescription" onChange={onChange} minLength={5} required/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="tag" className="form-label">Tag</label>
                                <input type="text" className="form-control" value={note.etag} id="etag" name="etag" onChange={onChange}/>
                            </div>
                        </form>


                    </div>
                    <div className="modal-footer">
                        <button ref= {refClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button disabled={note.etitle.length<5 || note.edescription.length<5 || note.etag.length<3} type="button" onClick={handleClick} className="btn btn-primary">Save changes</button>
                    </div>
                </div>
            </div>
        </div>
    

        
        <div className='row my-3'>
            <h2> Your Notes</h2>
            <div className='container'>
            {notes.length===0 && 'No notes to display'}
            </div>
            {notes.map((note) =>{
            return <NotesItem key={note._id} updateNote={updateNote} note={note} showAlert={props.showAlert}/>;
            })}
        </div>  
        </>
    )
}

export default Notes
