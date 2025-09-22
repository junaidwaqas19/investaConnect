import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import singleauthor from '../assets/images/single-author.jpg';
import author from '../assets/images/author.jpg';
import DateDisplay from '../Components/DateFormat';
import FavorutieListTable from '../Components/FavorutieListTable';

const UserProflieLog = ({ user, id }) => {
    const [creatorList, setCreatorList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCreatorList = async () => {
            try {
                const response = await CreatorApi.creatorById(id);
                setCreatorList(response.data);
                setLoading(false); // Set loading to false after data is fetched
            } catch (error) {
                console.error('Error fetching creator list:', error);
                setLoading(false); // Set loading to false in case of error
            }
        };

        fetchCreatorList();

        // Cleanup function
        return () => {
            setLoading(true); // Reset loading state when component unmounts
        };
    }, [id]);

    return (
        <div>
            <div className="page-heading normal-space">
                {/* Header content */}
            </div>
            <div className="author-page">
                {loading ? ( // Display loader while loading is true
                    <div className="loader">Loading...</div>
                ) : (
                    <div className="container">
                        {/* User profile content when loading is false */}
                        <div className="row">
                            {/* Iterate over creatorList and render creator items */}
                            {Array.isArray(creatorList) && creatorList.map((creator, index) => (
                                <div className="col-lg-3 col-md-6" key={index}>
                                    <div className="item">
                                        {/* Creator item content */}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className='row'>
                            {/* Render FavorutieListTable if user is investor */}
                            {user.user_role === 'investor' && (
                                <FavorutieListTable />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProflieLog;
