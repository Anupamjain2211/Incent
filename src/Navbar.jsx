import React from 'react'

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="logo-section">
            <div className="logo">i</div>
            <span className="brand-name">Insent</span>
        </div>
        
        <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#stats">Stats</a></li>
            <li><a href="#download">Download</a></li>
        </ul>
        
        <a href="#get-started" className="cta-button">Get Started</a>
    </nav>
    </>
  )
}

export default Navbar
