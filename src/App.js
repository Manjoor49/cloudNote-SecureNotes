

// TYPE "npm run both" IN TERMINAL BEACAUSE I CONNECTED BACKEND + FRONTENED USING CONNCURRRENT 
//   YOU CAN SEE IN PACKAGE.JSON IN LINE 22 

// email : jakeG@gmail.com ; password : jake123
// email : bradpit@gmail.com ; password : brad123

// if u getting error in databse in mongodb so make sure that 'db.js' file in backend has same url coppy your connection string



import './App.css';
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  
} from "react-router-dom";
import NoteState from './context/notes/NoteState';
import Alert from './components/Alert';
import Signup from './components/Signup';
import Login from './components/Login';
import { useState } from "react";


function App() {
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) =>{
      setAlert({
        msg : message,
        type : type
      })
      setTimeout(() => {
        setAlert(null)
      }, 1500);
    }

  return (
   <> 
   <NoteState>
      <Router>
        <Navbar/>
        <Alert alert={alert}/>
        <div className='container'>
          <Routes>
            <Route exact path="/" element={<Home showAlert={showAlert}/>}/>
            <Route exact path="/about" element={<About />} />
            <Route exact path="/login" element={<Login showAlert={showAlert}/>} />
            <Route exact path="/signup" element={<Signup showAlert={showAlert} />}/>
          </Routes>
        </div>
      </Router>
    </NoteState>

   </>
  )
}

export default App;
