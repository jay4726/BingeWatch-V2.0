import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../assets/images/Logo1.png';

function Header() {
    const location = useLocation();
    const [activeLink, setActiveLink] = useState('');
    const [showInput, setShowInput] = useState(false);
    const [navbarOpen, setNavbarOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showHoverBox, setShowHoverBox] = useState(false); // Track hover state
    const [userName, setUserName] = useState(null); // Track login state
    const navRef = useRef();
    const hoverBoxRef = useRef(null);

    // Check login state on load
    useEffect(() => {
        const updateUserName = () => {
            const storedName = localStorage.getItem('name');
            setUserName(storedName ? storedName : null);  // Update userName when name is stored
        };
    
        window.addEventListener('storage', updateUserName); // Listen for storage changes across tabs
        updateUserName();  // Also run on mount
    
        return () => {
            window.removeEventListener('storage', updateUserName); // Cleanup
        };
    }, []);
    

    useEffect(() => {
        const pathname = location.pathname;
        if (pathname.startsWith('/movie-show/')) {
            setActiveLink('/movies-shows');
        } else {
            setActiveLink(pathname);
        }
    }, [location]);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 100;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleNavbar = () => {
        setNavbarOpen(!navbarOpen);
    };

    const handleOutsideClick = (event) => {
        if (hoverBoxRef.current && !hoverBoxRef.current.contains(event.target)) {
            setShowHoverBox(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleOutsideClick);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []);

    const handleSearchClick = () => {
        setShowInput(!showInput);
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('name');
        setUserName(null);
        setShowHoverBox(false);  // Hide hover box after logout
    };
    


    return (
        <>
            <header className={scrolled ? 'scrolled' : ''}>
                <nav className="navbar navbar-expand-lg">
                    <div className="container-fluid" id="Header">
                        <div className="mobile_nav">
                            <div className="mobile_logo_btn">
                                <div className="logo">
                                    <Link to="/">
                                        <img src={Logo} alt="" />
                                        <p className="sitelogo">
                                            Binge<span>Watch</span>
                                        </p>
                                    </Link>
                                </div>
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    onClick={toggleNavbar}
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>
                            </div>
                            <div
                                className={`collapse navbar-collapse ${navbarOpen ? 'show' : ''}`}
                                ref={navRef}
                            >
                                <div className="nav-links">
                                    <ul>
                                        <li>
                                            <Link
                                                to="/"
                                                className={activeLink === '/' ? 'active' : ''}
                                                onClick={toggleNavbar}
                                            >
                                                Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                to="/movies-shows"
                                                className={activeLink === '/movies-shows' ? 'active' : ''}
                                                onClick={toggleNavbar}
                                            >
                                                Movies & Shows
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                to="/support"
                                                className={activeLink === '/support' ? 'active' : ''}
                                                onClick={toggleNavbar}
                                            >
                                                Support
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                to="/subscriptions"
                                                className={activeLink === '/subscriptions' ? 'active' : ''}
                                                onClick={toggleNavbar}
                                            >
                                                Subscriptions
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="nav-icons">
                                <div className="search-box">
                                    <i
                                        className={`bx ${showInput ? 'bx-x' : 'bx-search'}`}
                                        onClick={handleSearchClick}
                                    ></i>
                                    {showInput && (
                                        <div className="input-box">
                                            <form action="#!">
                                                <input type="text" placeholder="Search..." />
                                            </form>
                                        </div>
                                    )}
                                </div>
                                <div
                                    className="login-hover-container"
                                    onMouseEnter={() => setShowHoverBox(true)}
                                    ref={hoverBoxRef}
                                >
                                    <div
                                        className="login-hover-container"
                                        onMouseEnter={() => setShowHoverBox(true)}
                                        onMouseLeave={() => setShowHoverBox(false)}
                                    >
                                        {userName ? (
                                            <span className={location.pathname === '/login' ? 'active' : ''}>
                                                <i className="fa-solid fa-user"></i>
                                            </span>
                                        ) : (
                                            <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
                                                <i className="fa-solid fa-user"></i>
                                            </Link>
                                        )}
                                        {showHoverBox && userName && (
                                            <div className="hover-box">
                                                <p>{userName}</p>
                                                <button className="btn btn-danger" onClick={handleLogout}>
                                                    Logout
                                                </button>
                                            </div>
                                        )}

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
            <style>
                {`
                .login-hover-container {
                    position: relative;
                    padding: 7px 0;
                    cursor: pointer;
                }
               .hover-box {
                    position: absolute;
                    top: 40px;
                    right: -60px;
                    background-color: white;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    padding: 10px;
                    border-radius: 5px;
                    text-align: center;
                    z-index: 10;
                    width: 143px;
                    display: flex;
                    align-items: center;
                    flex-direction: column;
                    gap: 13px;
                    align-items: center;
                    justify-content: space-between;
                }
                `}
            </style>
        </>
    );
}

export default Header;
