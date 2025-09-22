import React, { useState, useEffect } from 'react';
import author from '../assets/images/author.jpg'; // Ensure correct path to image
import author2 from '../assets/images/author-02.jpg'; // Ensure correct path to image
import author3 from '../assets/images/author-03.jpg'; // Ensure correct path to image
import { UserListApi } from '../ClassApi/UserListApi'; // Ensure correct path to API
import { Link } from 'react-router-dom';

const UserList = ({ user_role }) => {
    const [userList, setUserList] = useState([]);
    const authorImages = [author, author2, author3]; // Array of author images
     
    useEffect(() => {
        const fetchUserList = async () => {
            try {
                const user_type = user_role === 'creator' ? 'investor' : 'creator';
                const response = await UserListApi.UserList(user_type);
                setUserList(response.data);
            } catch (error) {
                console.error("Error fetching user list:", error);
            }
        };

        fetchUserList();
    }, [user_role]);

    console.log(userList);

    return (
        <div className="col-lg-12">
            <div className="row">
                {Array.isArray(userList) && userList.length > 0 ? (
                    userList.map((user, index) => (
                        
                        <div className="col-lg-3 col-sm-6" key={index}>
                            <div className="item">
                              <Link to={`/user-profile/${user.id}`}>
                                <h4>{index + 1}.</h4>
                                <img src={authorImages[index % authorImages.length]} alt="User" /> {/* Cycle through author images */}
                                <h6>{user.name}<br /><a href="#">{user.email}</a></h6> {/* Adjust according to your user data */}
                              </Link> 
                            </div>
                            
                        </div>
                    ))
                ) : null}
            </div>
        </div>
    );
};

export default UserList;
