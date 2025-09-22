import React, { useState, useEffect } from 'react';
import Header from '../Components/Header/Header';
import Footer from '../Components/Footer/Footer';
import singleauthor from '../assets/images/single-author.jpg';
import author from '../assets/images/author.jpg';

import { Link } from 'react-router-dom';
import { UserStateContext } from '../Context/AuthContext';

import DateDisplay from '../Components/DateFormat';
import FavorutieListTable from '../Components/FavorutieListTable';
import axiosClient from '../axios-client';
import { CreatorApi } from '../ClassApi/CreatorIdeaApi';

const UserDetail = () => {
    const { user } = UserStateContext();
    const [creatorList, setCreatorList] = useState([]);
    
    useEffect(() => {
        document.title = "InvestaConnect | Explore";            
        

        const user_id = (user.user_role === 'creator'?user.id:'') 

            const fetchCreatorList = async () => {
                try {
                    const response = await CreatorApi.creatorById(user_id);
                    setCreatorList(response.data);
                } catch (error) {
                    console.error('Error fetching creator list:', error);
                }
            };
      

            fetchCreatorList();
            
    }, [user]);

    return (
        <>
            <Header />
            <div className="page-heading normal-space">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h6>{user?.user_role === 'creator' ? 'Creator' : 'Investor'} Details</h6>
                            <h2>View Details For {user?.user_role === 'creator' ? 'Creator' : 'Investor'}</h2>
                            <div className="buttons">
                            
                                {user.user_role === 'investor' && (
                                    <div className="main-button">
                                        <Link to={"/explore"}>Explore Our Ideas</Link>
                                    </div>
                                )}
                                {user.user_role === 'creator' && (
                                    <div className="border-button">
                                        <Link to={"/create"}>Create Your Idea</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="author-page">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="author">
                                <img src={singleauthor} alt="" />
                                <h4>{user.name} <br /> <a href="#">@{user.name}</a></h4>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="right-info">
                                <div className="row">
                                    <div className="col-4">
                                        <div className="info-item">
                                            <i className="fa fa-heart"></i>
                                            <h6>1238 <em>Likes</em></h6>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="info-item">
                                            <i className="fa fa-hand"></i>
                                            <h6>1238 <em>Likes</em></h6>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="info-item">
                                            <i className="fa fa-dollar"></i>
                                            <h6>1238 <em>Likes</em></h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-5">
                                        <h5>559 Followers</h5>
                                    </div>
                                    <div className="col-7">
                                        <div className="main-button">
                                            <a href="#">Follow @{user.name}</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <div className="section-heading">
                                <div className="line-dec"></div>
                                <h2>{user.name} <em>Items</em>.</h2>
                            </div>
                        </div>
                        <div className="row">
                            {Array.isArray(creatorList) && creatorList.map((creator, index) => (
                                <div className="col-lg-3 col-md-6" key={index}>
                                    <div className="item">
                                        <div className="row">
                                            <div className="col-lg-12">
                                                <span className="author">
                                                    <img src={author} alt="" />
                                                </span>
                                                <img src={`http://localhost:8000/${creator.display_image}`} alt="" />
                                                <h4>{creator.title}</h4>
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="line-dec"></div>
                                                <div className="row">
                                                    <div className="col-6">
                                                        <span>Current Bid: <br /> <strong>{creator.royalities}</strong></span>
                                                    </div>
                                                    <div className="col-6">
                                                        <span>Ends In: <br /><strong><DateDisplay dateString={creator.ideaCompletionDate} /></strong></span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="main-button">
                                                    <Link to={`/detail/${creator.id}`}>View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                       <div className='row'>
                         
                        {
                            user.user_role==='investor'&&(
                                <FavorutieListTable/>
                            )
                        }
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default UserDetail;
