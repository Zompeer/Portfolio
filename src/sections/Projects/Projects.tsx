import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Projects.css";


export function Projects(){
    const { t } = useLanguage();
    const [ selected, setSelected ] = useState(0);

    const Tab = ({title, sel, onClick} : {title: string, sel: boolean, onClick: ()=>void})=>{
        return (
        <button className={sel ? "tabItem selected" : "tabItem"} onClick={onClick}>
            {title}
        </button>
        );
    };
    const Project = ({project}: {project: {title:string, type: string, problem: string, tools: string[]}})=>{
        const { t } = useLanguage();
        return (
            <div className="projectContainer">
                <h1>{project.type}</h1>
                <div className="desc">{project.problem}</div>
                <h1>{t.projects.implemented_tools}</h1>
                <ul>
                {project.tools.map((item)=>(
                    <li className="projectTool">{item}</li>
                ))}
                </ul>
            </div>
        );
    }
    return (
        <div className="sectionProject">
            <div className="tabs">
                {t.projects.projects.map((item: any, idx: number) => (
                    <Tab title={item.title} sel={idx==selected} onClick={()=>setSelected(idx)}/>
                ))}
            </div>
            <Project project={t.projects.projects[selected]}/>
        </div>
    );
}