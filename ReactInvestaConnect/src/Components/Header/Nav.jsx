import React, { useState } from 'react';
import { UserStateContext } from '../../Context/AuthContext';
import { Link, useLocation } from "react-router-dom";
import IdeaNotification from '../IdeaNotfication';

const Nav = ({ handleLogout }) => {
    const { user } = UserStateContext();
    const location = useLocation();
    const [showNotifications, setShowNotifications] = useState(false);
    

    const handleMouseEnter = () => {
        setShowNotifications(true);
    };

    const handleMouseLeave = () => {
        setShowNotifications(false);
    };

    return (
        <div>
            <nav className="main-nav">
                <Link to="/home" className="logo">
                    <em>InvestaConnect</em>
                </Link>
                <ul className="nav">
                    <li><Link to="/home" className={location.pathname === '/home' ? "active" : ''}>Home</Link></li>
                    {user.user_role === 'investor' && (
                        <li><Link to="/explore" className={location.pathname === '/explore' ? "active" : ''}>Explore</Link></li>
                    )}
                    {user.user_role === 'creator' && (
                        <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                            <Link>
                                <span className={location.pathname === '/detail' ? "active" : ''}>
                                    <IdeaNotification  visible={showNotifications} />
                                </span>
                            </Link>
                        </li>
                    )}
                    <li>
                        <Link to="/user" className={location.pathname === '/user' ? "active" : ""}>
                             My Profile
                        </Link>
                    </li>
                    {user.user_role === 'creator' && (
                        <li>
                            <Link to="/create" className={location.pathname === '/create' ? "active" : ''}>Create Idea</Link>
                        </li>
                    )}
                    <li><Link onClick={handleLogout}>Logout</Link></li>
                </ul>
                <a className='menu-trigger'>
                    <span>Menu</span>
                </a>
            </nav>
        </div>
    );
};

export default Nav;
