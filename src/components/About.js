// import React, { useContext, useEffect } from 'react';
// import noteContext from "../context/notes/NoteContext";


const About = () => {
  return (
      <div className="card text-center">
        <h2 className="card-header">
          About Us :
        </h2>
        <div className="card-body mt-3 mb-3" >
          <h6 lass="card-title">Manjoor Mohammed - creator of cloudNote </h6>
          <p className="card-text">cloudNote is a secure and user-friendly notes app built with the MERN stack. Users can sign up, sign in, and manage their personal notes effortlessly. With features like secure storage in MongoDB, personalized accounts, and a smooth React interface, its perfect for students, professionals, and anyone who loves staying organized.
          </p>
                    
        </div>
        <div className="card-footer text-body-secondary">
          14-sep-2025
        </div>
      </div>
  )
}

export default About