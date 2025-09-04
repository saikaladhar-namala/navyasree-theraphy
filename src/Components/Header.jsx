import React from 'react'
import { Link } from 'react-router-dom'  

const Header = () => {
    return (
        <>
            <nav>
                <div>
                    <span className="main-title-text">Navyasree Speech Therapy & Child Development Center</span>
                </div>
                <div className="navbar-links-container">
                    <Link to="/about">About</Link>
                    <Link to="/"> <button className="primary-button">Home</button></Link>
                   
                </div>
            </nav>
        </>
    )
}

export default Header
