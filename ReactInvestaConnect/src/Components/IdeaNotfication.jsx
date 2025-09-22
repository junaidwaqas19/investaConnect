import React, { useEffect, useState } from 'react';
import axiosClient from '../axios-client';
import { useNavigate } from 'react-router-dom';
import { UserStateContext } from '../Context/AuthContext';

const IdeaNotification = () => {
    const [notifications, setNotifications] = useState([]);
    const [visible, setVisible] = useState(false);
    const [fetching, setFetching] = useState(false);
    const navigate = useNavigate();
    const { user } = UserStateContext();

    useEffect(() => {
        const fetchNotifications = async () => {
            if (fetching) return;
            try {
                setFetching(true);
                const response = await axiosClient.get(`/notifications/${user.id}`);
                console.log(response.data);
                setNotifications(response.data);
            } catch (error) {
                console.error('Error fetching notifications', error);
            } finally {
                setFetching(false);
            }
        };

        fetchNotifications();
        const interval = setInterval(fetchNotifications, 5000);

        return () => clearInterval(interval);
    }, [fetching, user.id]);

    const handleNotificationClick = (notificationId, ideaId) => {
        navigate(`/detail/${ideaId}`);
    };

    const handleMouseEnter = () => {
        setVisible(true);
    };

    const handleMouseLeave = () => {
        setVisible(false);
    };

    return (
        <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <span>Idea Notifications <sup className="notification-count">{notifications.length}</sup></span>
            <div className={`notification-list ${visible ? 'visible' : ''}`}>
                <ul className="notification-ul">
                    {notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className="notification-item"
                            onClick={() => handleNotificationClick(notification.id, notification.idea_id)}
                        >
                            <img
                                src={`http://localhost:8000/${notification.idea_image}`}
                                alt="Idea"
                                className="notification-image"
                            />
                            <div>
                                <span className="notification-text">{notification.idea_name}{notification.unreadcount} Investor Request</span>
                                
                            </div>
                            
                        </div>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default IdeaNotification;
