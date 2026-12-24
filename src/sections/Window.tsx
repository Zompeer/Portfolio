import "./Window.css";
//import { useLanguage } from "../context/LanguageContext";
import { useState, useRef } from 'react'

type Position = { x: number; y: number };
type WindowProps = {
    title: string;
    window_id: number;
    style?: React.CSSProperties;
    onClose : (nval: boolean) => void;
    onFocus: (nval: number) => void;
    content: React.ReactNode;
}
export function Window({title, window_id, style, onClose, onFocus, content} : WindowProps){
    //const { t, lang, toggleLang } = useLanguage();
    const [pos, setPos] = useState<Position>({ x: 100, y: 100 });
    const arrastrando = useRef(false);
    const offset = useRef<Position>({ x: 0, y: 0 });

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        arrastrando.current = true;
        // Guardamos qué tan lejos del borde izquierdo/superior se hizo clic
        offset.current = {
        x: e.clientX - pos.x,
        y: e.clientY - pos.y,
        };
        // Captura el puntero para que no se "suelte" si mueves el mouse muy rápido
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!arrastrando.current) return;
        const rawX = e.clientX - offset.current.x;

        setPos({
        x: rawX,
        y: e.clientY - offset.current.y,
        });
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        arrastrando.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
    };
    const INTERACTIVE_SELECTOR =
        'button, a, input, select, textarea, [role="button"], [data-no-custom-focus]';
    const handleFocus = (e: any) => {
        if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
            return;
        }
        onFocus(window_id);
    }

    return (
        <div className="window" style={{...style, left: `${pos.x}px`, top: `${pos.y}px`,}} onPointerDown={handleFocus}>
            <div className="windowTitle"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}>{title}<button onPointerDown={(e) => e.stopPropagation()} className="closeBtn" onClick={()=>onClose(false)}>x</button></div>
            {content}
        </div>
    );
}