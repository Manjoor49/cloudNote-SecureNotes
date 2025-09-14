const express = require('express');
const router = express.Router();
var fetchUser = require('../middleware/fetchUser');
var Notes = require ('../models/Notes');
const { body, validationResult } = require('express-validator');


// Router 1 = fetch all note in database using : GET /api/notes/getchallnotes. LOGIN REQUIRED
router.get('/fetchallnotes', fetchUser, async (req,res) =>{
    try {
        const notes = await Notes.find({user : req.user.id});
        res.json(notes)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("inetrnal server Error Occured")
    }
})

// Router 2 = adding a note using : POST /api/notes/addnote. LOGIN REQUIRED
router.post('/addnote', fetchUser, [
    body('title', 'Minimum 3 characters required').isLength({ min: 3 }),
    body('description', 'Description should be at least 5 characters').isLength({ min: 5 })
], async (req, res) => {
    try {
        const { title, description, tag } = req.body;
    // ❌ Validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const note = new Notes({
            title,
            description,
            tag,
            user: req.user.id  
        });
        const savedNote = await note.save();
        res.json(savedNote);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error Occurred");
    }
});

// Router 3 = updating a note using : PUT /api/notes/updatenote. LOGIN REQUIRED
router.put('/updatenote/:id', fetchUser, async (req, res) => {
    try {
        const{title, description, tag} = req.body;
        // Create a new Note Object
        const newNote = {};
        if(title)newNote.title = title;
        if(description)newNote.description = description;
        if(tag)newNote.tag = tag;
    
        // find a Note to be Updated and Update it
        let note = await Notes.findById(req.params.id)
        if(!note){
            return res.status(404).send("not found")
        }
        if(note.user.toString() !== req.user.id){
            return res.status(401).send("not allowed")
        };
        note = await Notes.findByIdAndUpdate(req.params.id, {$set : newNote}, {new : true})
        res.json({note});
    }catch (error) {
    console.error("Error Message:", error.message);
    console.error("Full Error:", error);
    res.status(500).send("Internal Server Error");
}
});

// Router 4 = Deleting a note using : Delete /api/notes/deletenote. LOGIN REQUIRED
router.delete('/deletenote/:id', fetchUser, async (req, res) => {
    try {
        // const{title, description, tag} = req.body;
    
        // find a Note to be delete and delete it
        let note = await Notes.findById(req.params.id)
        if(!note){
            return res.status(404).send("not found")
        }
        // Allow Deletion only if user own this Note
        if(note.user.toString() !== req.user.id){
            return res.status(401).send("not allowed")
        };
        note = await Notes.findByIdAndDelete(req.params.id)
        res.json({"success" : "Note has been Deleted", note : note});
    }catch (error) {
    console.error("Error Message:", error.message);
    console.error("Full Error:", error);
    res.status(500).send("Internal Server Error");
}

});
module.exports = router;