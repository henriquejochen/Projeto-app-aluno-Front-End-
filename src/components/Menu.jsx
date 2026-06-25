import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
    { to: '/dashboard', label: 'Painel' },
    { to: '/disciplinas', label: 'Disciplinas' },
    { to: '/tutor', label: 'Tutor IA' },
    { to: '/perfil', label: 'Perfil' },
];

function getClass({ isActive }) {
    return 'menu__item' + (isActive ? ' menu__item--active' : '');
}

export default function Menu() {
    const [aberto, setAberto] = useState(false);
    return (
        <header className="menu">
            <div className="menu__body">
                <h1 className="menu__title">Academia <span>Portal do aluno</span></h1>
                <nav className="menu__links">
                    {links.map(l => <NavLink key={l.to} to={l.to} className={getClass}>{l.label}</NavLink>)}
                </nav>
                <button className="menu__hamburger" onClick={() => setAberto(!aberto)} aria-label="Menu">
                    <span /><span /><span />
                </button>
            </div>
            <nav className={`menu__mobile ${aberto ? 'open' : ''}`}>
                {links.map(l => (
                    <NavLink key={l.to} to={l.to} className={getClass} onClick={() => setAberto(false)}>
                        {l.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}
