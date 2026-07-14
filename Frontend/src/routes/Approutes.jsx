import { Routes,Route } from "react-router-dom";
import PublicLayout from "../pages/layouts/PublicLayout";
import Home from "../pages/public/Home/Home";
import Matches from "../pages/public/Matches/Matches";
import News from "../pages/public/News/News";
import Gallery from "../pages/public/Gallery/Gallery";
import Honors from "../pages/public/Honors/Honors";
import Sponsors from "../pages/public/Sponsors/Sponsors";
import About from "../pages/public/About/About";
import Contact from "../pages/public/Contact/Contact";


const Approutes = () => {
  return (
    <Routes>
        <Route element={<PublicLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/matches" element={<Matches/>}/>
        <Route path="/news" element={<News/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        <Route path="/honors" element={<Honors/>}/>
        <Route path="/sponsors" element={<Sponsors/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        </Route>

      
    </Routes>
  );
}

export default Approutes
