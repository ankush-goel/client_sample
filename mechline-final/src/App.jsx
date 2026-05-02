import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Inquiry from "./pages/Inquiry";

function Navbar(){
return(
<header>
<div>MECHLINE</div>
<div>
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>
<Link to="/inquiry">Inquiry</Link>
</div>
</header>
)}

function Footer(){
return <footer>© 2026 MECHLINE | GSTIN: 09AAPCM6536P1ZH</footer>
}

export default function App(){
return(
<BrowserRouter>
<Navbar/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="/inquiry" element={<Inquiry/>}/>
</Routes>
<Footer/>
</BrowserRouter>
)}
