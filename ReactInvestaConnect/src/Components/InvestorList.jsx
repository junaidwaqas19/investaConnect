import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { InvestorApi } from '../ClassApi/InvestorApi'; // Ensure correct path to API
import author from '../assets/images/author.jpg'; // Ensure correct path to image
import author2 from '../assets/images/author-02.jpg'; // Ensure correct path to image
import author3 from '../assets/images/author-03.jpg';
import axiosClient from '../axios-client';

const InvestorList = ({ id }) => {
    const [unreadInvestors, setUnreadInvestors] = useState([]);
    const [readInvestors, setReadInvestors] = useState([]);
    const [loadingUnread, setLoadingUnread] = useState(true);
    const [loadingRead, setLoadingRead] = useState(true);
    const authorImages = [author, author2, author3];

    const markAsRead = async (id) => {
        try {
            await axiosClient.post(`/notifications/mark-as-read/${id}`);
            // Optionally, refetch or update the state to reflect the change
        } catch (error) {
            console.error("Error marking notification as read:", error);
        }
    }

    useEffect(() => {
        const fetchUnreadInvestors = async () => {
            try {
                const response = await InvestorApi.getInvestorsWithRoyalties(id);
                setUnreadInvestors(response.data);
                setLoadingUnread(false);
            } catch (error) {
                console.error("Error fetching unread investors:", error);
                setLoadingUnread(false);
            }
        };

        const fetchReadInvestors = async () => {
            try {
                const response = await axiosClient.get(`/fetch-read`);
                setReadInvestors(response.data);
                setLoadingRead(false);
            } catch (error) {
                console.error("Error fetching read investors:", error);
                setLoadingRead(false);
            }
        };

        fetchUnreadInvestors();
        fetchReadInvestors();
    }, [id]);

    return (
        <div className="col-lg- " style={{ backgroundColor: 'black', color: 'white' }}>
            <div className="row">
                {loadingUnread ? (
                    <p>Loading...</p>
                ) : (
                    unreadInvestors.length > 0 && (
                        <>
                            <h2>Unread Investors</h2>
                            {unreadInvestors.map((investor, index) => (
                                <div className="col-lg-3 col-sm-6" key={index}>
                                    <div className="item">
                                        <Link to={`/user-profile/${investor.id}`} onClick={() => markAsRead(investor.id)}>
                                            <div className="investor-info">
                                                <img className="investor-avatar" src={authorImages[index % authorImages.length]} alt="User" />
                                                <div className="investor-details">
                                                    <h6 className="investor-name">{investor.name}</h6>
                                                    <a className="investor-email" href={`mailto:${investor.email}`}>{investor.email}</a>
                                                </div>
                                            </div>
                                            <p className="investor-royalties-request">Royalties Requests: {investor.royalties}</p>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </>
                    )
                )}
            </div>

            <div className="row">
                {loadingRead ? (
                    <p>Loading...</p>
                ) : (
                    readInvestors.length > 0 && (
                        <>
                            <h2>Read Investors</h2>
                            {readInvestors.map((investor, index) => (
                                <div className="col-lg-3 col-sm-6" key={index}>
                                    <div className="item">
                                        <div className="investor-info">
                                            <img className="investor-avatar" src={authorImages[index % authorImages.length]} alt="User" />
                                            <div className="investor-details">
                                                <h6 className="investor-name">{investor.name}</h6>
                                                <a className="investor-email" href={`mailto:${investor.email}`}>{investor.email}</a>
                                            </div>
                                        </div>
                                        <p className="investor-royalties-request">Royalties Requests: {investor.royalties}</p>
                                    </div>
                                </div>
                            ))}
                        </>
                    )
                )}
            </div>
        </div>
    );
};

export default InvestorList;
