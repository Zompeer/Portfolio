import { useState } from 'react'
import './App.css'
import { useLanguage } from "./context/LanguageContext";
import { FaBriefcase } from "react-icons/fa6";
import { FaWrench, FaUser, FaBook, FaMailBulk  } from "react-icons/fa";
import { Window } from './sections/Window';
import { About } from './sections/about/About';
import { Skills } from './sections/skills/Skills';
import { Projects } from './sections/Projects/Projects';


function App() {
  const { t, lang, toggleLang } = useLanguage();
  const [ navOpened, setNavOpened ] = useState(false);
  const [ about, setAbout ] = useState(false);
  const [ skills, setSkills ] = useState(false);
  const [ projects, setProjects ] = useState(false);
  const [ layers, setLayers ] = useState([0,0,0,0,0]);

  const Taskbar = ()=>{
    return (
      <div className="taskBar">
        <button type="button" className={navOpened ? "start opened" :"start"} onClick={()=> setNavOpened((prev) => !prev)}>{t.taskbar.start}</button>
        <button type="button" className="lang" onClick={()=> toggleLang()}>{lang.toUpperCase()}</button>
      </div>
    );
  };
  const updateLayer = (layer: number)=> {
    let lys = [layers[0], layers[1], layers[2], layers[3], layers[4]];
    const layerVal = layers[layer];
    
    lys.forEach((ly, idx) => {
      if(ly > layerVal) lys[idx] --;
    });
   lys[layer] = 5;
   setLayers(() => [...lys]);
  }

  const Navigator = ()=>{
    return (
      <div className="navContainer">
        <div className="navTitle">
          Eduardo Daniel Solis Galindo
        </div>
        <nav>
          <ul>
            <li><button onClick={() => {setAbout((prev) => !prev); updateLayer(0);}}><FaUser className="icon" size={32}/>{t.nav.about_me}</button></li>
            <li><button onClick={() => {setSkills((prev) => !prev); updateLayer(1)}}><FaWrench className="icon" size={32}/>{t.nav.skills}</button></li>
            <li><button onClick={() => {setProjects((prev) => !prev); updateLayer(2)}}><FaBriefcase className="icon" size={32}/>{t.nav.projects}</button></li>
            <li><button><FaBook className="icon" size={32}/>{t.nav.education}</button></li>
            <li><button><FaMailBulk  className="icon" size={32}/>{t.nav.contact}</button></li>
          </ul>
        </nav>
      </div>
    );
  };

  return (
    <div className="mainBody">
      <Taskbar/>
      {navOpened ? <Navigator/> : <></>}
      <main>
        {about ? <Window window_id={0} title={t.nav.about_me} content={<About/>} style={{zIndex: layers[0]}} onClose={setAbout} onFocus={updateLayer}/> : <></>}
        {skills ? <Window window_id={1} title={t.nav.skills} content={<Skills/>} style={{zIndex: layers[1]}} onClose={setSkills} onFocus={updateLayer}/> : <></>}
        {projects ? <Window window_id={2} title={t.nav.projects} content={<Projects/>} style={{zIndex: layers[2]}} onClose={setProjects} onFocus={updateLayer}/> : <></>}
      </main>
    </div>
  )
}
export default App
