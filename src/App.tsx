import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Link } from "react-router-dom";
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Request from './components/BookRequest'
import Feedback from './components/EventFeedback'
import './App.css'




function App() {
  return (
    <BrowserRouter>
   
   <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/services">Services</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/request">Request</Link>
    <Link to="/feedback">Feedback</Link>
 
    <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/about" element={<About />}/>
    <Route path="/services" element={<Services />}/>
    <Route path="/contact" element={<Contact />}/>
    <Route path="/request" element={<Request/>}/>
    <Route path="/feedback" element={<Feedback/>}/>
   
    </Routes>
    </BrowserRouter>
  );
}


export default App
