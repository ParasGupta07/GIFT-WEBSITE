import React, { useState } from 'react';
import './Header.css';
import logo from '../../logo.svg';

const MiddleHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState(null); // Track the currently open submenu

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const toggleSubmenu = (submenuName) => {
        setOpenSubmenu(prevSubmenu => (prevSubmenu === submenuName ? null : submenuName));
    }

    return (
        <>
            <div className="middle-header">
                <div className="header-part logo-part" style={{ flexBasis: '20%' }}>
                    <img src={logo} alt="Logo" className="logo" />
                </div>
                <div className="header-part red-box" style={{ flexBasis: '30%' }}>
                    <div className="icon-text-container">
                        <div><i className="fa-solid fa-truck-fast header-icon"></i></div>
                        <div className="text">
                            <p>Free standard shipping</p>
                            <h2>on all orders over $99</h2>
                        </div>
                    </div>
                </div>
                <div className="header-part red-box" style={{ flexBasis: '30%' }}>
                    <div className="icon-text-container">
                        <i className="fa-solid fa-headset header-icon"></i>
                        <div className="text">
                            <p>support@example.com</p>
                            <h2>012 - 345 - 6789</h2>
                        </div>
                    </div>
                </div>
                <div className="header-part red-box cart-container" style={{ flexBasis: '20%' }}>
                    <div className="icon-text-container">
                        <i className="fa-solid fa-cart-shopping header-icon"></i>
                        <div className="text">
                            <p>Cart: 0 items</p>
                            <h2>$0</h2>
                        </div>
                    </div>
                    <div className="cart-popup">
                        <div className="cart-popup-head">
                            <h4>Your Cart</h4>
                            <span className="close-popup">&times;</span>
                        </div>
                        <hr />
                        <p>Your cart is currently empty.</p>
                    </div>
                </div>
                <div className="hamburger-container" onClick={toggleMenu}>
                    <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} hamburger-icon`}></i>
                </div>
            </div>
            <div className={`side-menu ${isMenuOpen ? 'open' : ''}`}>
                <div className="menu">
                    <ul>
                        <li><a href="#home" className='span-outer'><span className='span-inner'>HOME</span></a></li>
                        <li className="dropdown" onClick={() => toggleSubmenu('shop')}>
                            <a href="#shop" className='span-outer'><span className='span-inner'>SHOP<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className={`dropdown-content ${openSubmenu === 'shop' ? 'open' : ''}`}>
                                <div className="dropdown-column">
                                    <h3>Shop Layouts</h3>
                                    <a href="#full-width">Shop - Fullwidth</a>
                                    <a href="#left-sidebar">Shop - Left Sidebar</a>
                                    <a href="#right-sidebar">Shop - Right Sidebar</a>
                                    <a href="#canvas-sidebar">Shop - Canvas Sidebar</a>
                                    <a href="#canvas-listview">Shop - Canvas Listview</a>
                                </div>
                                <div className="dropdown-column">
                                    <h3>Product Layout</h3>
                                    <a href="#horizontal-thumbnail">Horizontal Thumbnail</a>
                                    <a href="#gallery">Gallery</a>
                                    <a href="#sticky-detail">Sticky Detail</a>
                                    <a href="#vertical-thumbnail">Vertical Thumbnail</a>
                                </div>
                                <div className="dropdown-column">
                                    <h3>Product Types</h3>
                                    <a href="#simple-product">Simple product</a>
                                    <a href="#variable-product">Variable product</a>
                                    <a href="#grouped-product">Grouped product</a>
                                    <a href="#external-product">External/Affiliate product</a>
                                </div>
                            </div>
                        </li>
                        <li className="dropdown" onClick={() => toggleSubmenu('pages')}>
                            <a href="#pages" className='span-outer'><span className='span-inner'>PAGES<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className={`dropdown-content ${openSubmenu === 'pages' ? 'open' : ''}`}>
                                <a href="#aboutus">About Us</a>
                                <a href="#our-team">Our Team</a>
                                <a href="#faq">FAQ</a>
                            </div>
                        </li>
                        <li><a href="#our-story" className='span-outer'><span className='span-inner'>OUR STORY</span></a></li>
                        <li className="dropdown" onClick={() => toggleSubmenu('blog')}>
                            <a href="#blog" className='span-outer'><span className='span-inner'>BLOG<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className={`dropdown-content ${openSubmenu === 'blog' ? 'open' : ''}`}>
                                <a href="#singleblog">Single Blog</a>
                            </div>
                        </li>
                        <li><a href="#contact" className='span-outer'><span className='span-inner'>CONTACT</span></a></li>
                    </ul>
                </div>
                <div className="search-input-container">
                    <input placeholder="Search.." id="search-input" className="search-input" name="text" type="text"/>
                </div>
            </div>
            {/* Lower Header starts here */}
            <div className="lower-header">
                <div className="menu">
                    <ul>
                        <li><a href="#home" className='span-outer'><span className='span-inner'>HOME</span></a></li>
                        <li className="dropdown">
                            <a href="#shop" className='span-outer'><span className='span-inner'>SHOP<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className="dropdown-content multi-column">
                                <div className="dropdown-column">
                                    <h3>Shop Layouts</h3>
                                    <a href="#full-width">Shop - Fullwidth</a>
                                    <a href="#left-sidebar">Shop - Left Sidebar</a>
                                    <a href="#right-sidebar">Shop - Right Sidebar</a>
                                    <a href="#canvas-sidebar">Shop - Canvas Sidebar</a>
                                    <a href="#canvas-listview">Shop - Canvas Listview</a>
                                </div>
                                <div className="dropdown-column">
                                    <h3>Product Layout</h3>
                                    <a href="#horizontal-thumbnail">Horizontal Thumbnail</a>
                                    <a href="#gallery">Gallery</a>
                                    <a href="#sticky-detail">Sticky Detail</a>
                                    <a href="#vertical-thumbnail">Vertical Thumbnail</a>
                                </div>
                                <div className="dropdown-column">
                                    <h3>Product Types</h3>
                                    <a href="#simple-product">Simple product</a>
                                    <a href="#variable-product">Variable product</a>
                                    <a href="#grouped-product">Grouped product</a>
                                    <a href="#external-product">External/Affiliate product</a>
                                </div>
                            </div>
                        </li>
                        <li className="dropdown">
                            <a href="#pages" className='span-outer'><span className='span-inner'>PAGES<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className="dropdown-content single-column">
                                <a href="#aboutus">About Us</a>
                                <a href="#our-team">Our Team</a>
                                <a href="#faq">FAQ</a>
                            </div>
                        </li>
                        <li><a href="#our-story" className='span-outer'><span className='span-inner'>OUR STORY</span></a></li>
                        <li className="dropdown">
                            <a href="#blog" className='span-outer'><span className='span-inner'>BLOG<i className="fa-solid fa-caret-down drop-icon"></i></span></a>
                            <div className="dropdown-content single-column">
                                <a href="#singleblog">Single Blog</a>
                            </div>
                        </li>
                        <li><a href="#contact" className='span-outer'><span className='span-inner'>CONTACT</span></a></li>
                    </ul>
                </div>
                <div className="search-input-container">
                    <input placeholder="Search.." id="search-input" className="search-input" name="text" type="text"/>
                </div>
            </div>
        </>
    )
}

export default MiddleHeader;
