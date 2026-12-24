import "./Skills.css";
import { useLanguage } from "../../context/LanguageContext";
import { useState, useEffect } from 'react';
import { FaLanguage, FaMicrosoft, FaDatabase, FaNetworkWired, FaCogs } from "react-icons/fa";
import { TbDeviceAnalytics } from "react-icons/tb";

type Posicion = { x: number; y: number };
type SkillProps = {
    icon: React.ReactNode;
    title: string;
    skill_id: number;
}
const SkillSection = ({skills}: {skills: string[]})=>{
    return (
    <div className="skillList">
        {skills.map((item)=>(
            <div className="skillRow">
            <div className="textBlack Bold">{item.split(":")[0]+":"}</div><div className="textBlack">{item.split(":")[1]}</div>
            </div>
        ))}
    </div>
    );
}
const LangSection = ()=>{
    const { t }= useLanguage();
    return (
        <SkillSection skills={[t.skills.sections.languages.spanish, t.skills.sections.languages.english]}/>
    );
}
const AnalyzeSection = ()=>{
    const { t }= useLanguage();
    return (
        <SkillSection skills={[
            t.skills.sections.data_and_automation.excel, 
            t.skills.sections.data_and_automation.google_sheets,
            t.skills.sections.data_and_automation.apps_script
        ]}/>
    );
}
const DBSection = ()=>{
    const { t }= useLanguage();
    return (
        <SkillSection skills={[t.skills.sections.databases.mysql, t.skills.sections.databases.sqlite]}/>
    );
}
const NetworkSection = ()=>{
    const { t }= useLanguage();
    return (
        <SkillSection skills={[t.skills.sections.infrastructure_and_networking.dns]}/>
    );
}
const SDSection = ()=>{
    const { t }= useLanguage();
    return (
        <SkillSection skills={[
            t.skills.sections.software_development.typescript,
            t.skills.sections.software_development.react,
            t.skills.sections.software_development.react_native,
            t.skills.sections.software_development.html_css,
            t.skills.sections.software_development.rest_apis,
            t.skills.sections.software_development.python,
            t.skills.sections.software_development.python_flask,
            t.skills.sections.software_development.git
        ]}/>
    );
}

export function Skills({}){
    const { t, lang, toggleLang } = useLanguage();

    const [ descTitle, setTitle ] = useState("");
    const [ selectedSkill, setSelectedSkill ] = useState(0);
    const [ desc, setDesc ] = useState([
        <LangSection />,
        <AnalyzeSection/>, 
        <DBSection/>,
        <NetworkSection/>,
        <SDSection/>
    ]);
    
    const Skill = ({icon, title, skill_id} : SkillProps) => {
        return (
            <button className={selectedSkill == skill_id ? "iconBtn selected" : "iconBtn"} onClick={() => {
                    setSelectedSkill(skill_id);
                    setTitle(title);
                }}>
                {icon};
                <div>{title}</div>
            </button>
        );
    }
    
    return (
        <div className="skillContainer">
            <div className="descContent">
                <h1>{selectedSkill ? descTitle : t.nav.skills}</h1>
                <div>{selectedSkill>0 ? desc[selectedSkill-1] : t.skills.intro}</div>
            </div>
            <div className="skillsContainer">
                <Skill skill_id={1} icon={<FaLanguage size={32} color="#000"/>} title={t.skills.languages}/>
                <Skill skill_id={2} icon={<TbDeviceAnalytics size={32} color="#000"/>} title={t.skills.data_and_automation}/>
                <Skill skill_id={3} icon={<FaDatabase size={32} color="#000"/>} title={t.skills.databases}/>
                <Skill skill_id={4} icon={<FaNetworkWired size={32} color="#000"/>} title={t.skills.infrastructure_and_networking}/>
                <Skill skill_id={5} icon={<FaCogs size={32} color="#000"/>} title={t.skills.software_development}/>
            </div>
        </div>
    );
}