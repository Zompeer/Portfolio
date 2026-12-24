import "./About.css";
import { useLanguage } from "../../context/LanguageContext";
import { useState } from 'react'

type Posicion = { x: number; y: number };

export function About(){
    const { t, lang, toggleLang } = useLanguage();
    
    return (
        <div>
            <div className="aboutHeader">
                <h2 className="career">{t.about.computer_engineer}</h2>
                <h1 className="name">Eduardo Daniel Solis Galindo</h1>
            </div>
            <p className="aboutSpeech">
                {t.about.speech}
            </p>
        </div>
    );
}