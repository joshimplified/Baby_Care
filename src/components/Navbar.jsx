import React from 'react'
// import '/website/src/App.css'
const Navbar = () => {
    return (
        <header>
            <h1 className="nav-head">Baby Care</h1>
            <nav>
                <ul className="nav-links" >
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="services.html">Services</a></li>
                </ul>
            </nav>
            <a className="cta" href="contact.html"><button>Contact</button></a>
        </header>
    )
}

export default Navbar