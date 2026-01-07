import React, { useState } from 'react';
import './Header.css';
import { FaMapMarkerAlt } from 'react-icons/fa';
import MiddleHeader from './MiddleHeader';

const Header = () => {
    const [showSignInBox, setShowSignInBox] = useState(false);

    const handleMouseEnter = () => {
        setShowSignInBox(true);
    };

    const handleMouseLeave = () => {
        setShowSignInBox(false);
    };

    return (
        <header className="header">
            {/* Upper Header */}
            <div className="upper-header">
                <div className="header-address">
                    <FaMapMarkerAlt className="header-location-icon" />
                    <div className='header-address-name'>46 Kingston Ave, Queensbury</div>
                </div>
                <div className="menu">
                    <ul>
                        <li className="has-dropdown" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                            <a href="#home">
                            <i className="icon fa-solid fa-arrow-right-to-bracket"></i> Sign In / Register
                            </a>
                            {showSignInBox && (
                                <div className="sign-in-box" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                                    <div className="sign-box-head">
                                    <h4 className='firsthead'>Sign In</h4>
                                    <h4 className='secondhead'>Create an Account</h4>
                                    </div>
                                    <hr />
                                    <div className="form-group">
                                        <label>Username or email <span>*</span></label>
                                        <input type="text" placeholder='Username'/>
                                    </div>
                                    <div className="form-group">
                                        <label>Password <span>*</span></label>
                                        <input type="password" placeholder='Password'/>
                                    </div>
                                    <button>Login</button>
                                    <p>Lost your password?</p>
                                </div>
                            )}
                        </li>
                        <li className='header-no-phone'><a href="#about-us"><i className="icon fas fa-info-circle"></i> About Us</a></li>
                        <li className='header-no-phone'><a href="#track-orders"><i className="icon fas fa-cogs"></i> Track Orders</a></li>
                        <li className='header-no-phone'><a href="#faq"><i className="icon fas fa-envelope"></i> FAQ</a></li>
                    </ul>
                </div>
            </div>
            {/* Middle Header */}
            <MiddleHeader/>
        </header>
    );
}

export default Header;
