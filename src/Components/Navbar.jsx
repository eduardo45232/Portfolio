import React from 'react'
import "./Navbar.css"

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-logo">&lt;Portfólio /&gt; </div>

            <ul className="nav-links">
                <li>
                    <a href="#home">Home</a>
                </li>

                <li>
                    <a href="#about">Sobre</a>
                </li>

                <li>
                    <a href="#project">Projetos</a>
                </li>

                <li>
                    <a href="#contact">Contato</a>
                </li>

            </ul>

        </nav>
    )
}

export default Navbar