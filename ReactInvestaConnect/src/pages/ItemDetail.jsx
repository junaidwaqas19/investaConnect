import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import author2 from '../assets/images/author-02.jpg';
import icon02 from '../assets/images/icon-02.png';
import icon04 from '../assets/images/icon-04.png';
import icon06 from '../assets/images/icon-06.png';
import { UserStateContext } from '../Context/AuthContext';
import axiosClient from '../axios-client';
import DateDifferenceDisplay from '../Components/DateDifference';
import IdeaProposalRequest from '../Components/IdeaProposalRequest';
import InvestorList from '../Components/InvestorList';
import { CreatorApi } from '../ClassApi/CreatorIdeaApi';
import IdeaList from '../Components/IdeaList';
import { toast } from '../services/sweet-alert';
const ItemDetail = () => {
  const { id } = useParams();
  const { user } = UserStateContext();
  const navigate = useNavigate();
  const [createIdea, setCreateIdea] = useState({
    display_image: '',
    title: '',
    description: '',
    royalities: '',
    price: '',
    creator_name: '',
    dateTime: '',
    ideaCompletionDate: ''
  });
  const [favouriteData,setFavouriteData]=useState({
     idea_id:'',
     creator_id:'',
     investor_id:'',
    });
    const fetchIdea = async () => {
      try {
        const response = await axiosClient.get(`/createIdeas/${id}`);
        console.log(response.data.data)
        setCreateIdea(response.data.data);
      } catch (error) {
        console.error('Error fetching idea:', error);
      }

    };
  useEffect(() => {
    document.title = "InvestaConnect | Explore"; 

      
      
    if (id) {
      fetchIdea();
      
    }
    
  }, [id]);

  const handleDeleteClick = async () => {
    if (!window.confirm('Are you sure you want to delete?')) {
      return;
    }
 
    try {
      await axiosClient.delete(`/createIdeas/${id}`);
      toast('success','Idea Deleted Successfullt!')
      navigate("/user");
    } catch (error) {
      console.error('Error deleting idea:', error);
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    let payload = {
      ...favouriteData,
          idea_id:createIdea.id,
          creator_id: createIdea.creator_id,
          investor_id: user.id,
    };
 console.log(payload)
 debugger;
  
 let response;
    try {     
      
      response = await axiosClient.post('/investorFavourites', payload);      
             fetchIdea();
            toast('success','Idea Added To Favoruite Successfully!')       
    } catch (error) {
      console.error('Error submitting data:', error);
    }
    

  };


  return (
    <>
      <Header />
      <div className="page-heading normal-space">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>InvestaConnect</h6>
              <h2>View Idea Details</h2>
              <div className="buttons">
                {user.user_role==='investor'&&
                <div className="main-button">
                  <Link to={'/explore'}>Explore Our Items</Link>
                </div>
                }
                {user.user_role==='creator' &&
                <div className="border-button">
                  <Link to={'/create'}>Create Your Idea</Link>
                </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="item-details-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <div className="line-dec"></div>
                <h2>View Details <em>For Item</em> Here.</h2>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="left-image">
                {createIdea.display_image ? (
                  <img src={`http://localhost:8000/${createIdea.display_image}`} alt="" />
                ) : (
                  <p>No image available</p>
                )}
              </div>
            </div>
            <div className="col-lg-5 align-self-center">
              <h4>{createIdea.title}</h4>
              <span className="author">
                <img src={author2} alt="" />
                <h6>{createIdea.name}<br /><a href="#">@InvestaConnect</a></h6>
              </span>
              <p>{createIdea.description}</p>
              <div className="row">
                <div className="col-3">
                  <span className="bid">
                    Current Bid<br /><strong>{createIdea.royalities} ETH</strong><br /><em>(${createIdea.price})</em>
                  </span>
                </div>
                <div className="col-4">
                  <span className="owner">
                    Owner<br /><strong>{createIdea.creator_name}</strong><br /><em>(@davidwalker)</em>
                  </span>
                </div>
                <div className="col-5">
                  <span className="ends">
                    Ends In<br /><strong>
                      <DateDifferenceDisplay 
                        startDate={createIdea.dateTime} 
                        endDate={createIdea.ideaCompletionDate} 
                      />
                    </strong><br/><em>({createIdea.ideaCompletionDate})</em>
                  </span>
                </div>
              </div>
              {user.user_role === 'investor' && (
                createIdea.investor_request === 'yes' ? (
                  <div className='mt-4'>
                    <h2   style={{ color: 'green' }}>You Submitted a Request.</h2>
                  </div>
                      ) : (
                        <IdeaProposalRequest 
                          idea_id={createIdea.id}  
                          investor_id={user.id} 
                          creator_id={createIdea.creator_id}
                          fetchIdea={fetchIdea}  // Pass the function reference here
                        />
                      )
                    )}

              {user.user_role==='creator' &&(
                <div>
                <button className="btn btn-success" onClick={() => navigate(`/create/edit/${id}`)}>Edit</button>
                <button className="btn btn-delete" onClick={handleDeleteClick}>Delete</button>
              </div>
              )}
               {user.user_role === 'investor' && (
                createIdea.favourtes === 'yes' ? (
                    <div className='mt-4'>
                        
                        <h2 style={{color:'red'}}>You Favourite Idea.</h2>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {/* Hidden inputs */}
                        <input type="hidden" name="idea_id" value={createIdea.id} />
                        <input type="hidden" name="creator_id" value={createIdea.creator_id} />
                        <input type="hidden" name="user_id" value={user.id} />

                        <button type="submit" id="form-submit" className="main-button" style={{ width: '300px', textAlign: 'center' }}>
                            Add To Favourites
                        </button>
                    </form>
                )
            )}
            </div>
          </div>
        </div>
      </div>
      <div>
      {user.user_role=='creator' &&
            
       <InvestorList id ={createIdea.id} />
      }
      </div>
      {user.user_role==='creator' &&(
          <div className="create-nft">
            <div className="container">
              <div className="row">
                <div className="col-lg-8">
                  <div className="section-heading">
                    <div className="line-dec"></div>
                    <h2>Create and List Your IDEAS on the InvestaConnect Platform.</h2>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="main-button">
                    <Link to={"/create"}>Create Your IDEA Now</Link>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="item first-item">
                    <div className="number">
                      <h6>1</h6>
                    </div>
                    <div className="icon">
                      <img src={icon02} alt="" />
                    </div>
                    <h4>Idea Development</h4>
                    <p>Begin by outlining your business concept. Define the problem your idea solves, identify your target audience, and consider the unique value proposition of your business. Use InvestaConnect's resources to research market trends, customer needs, and competitor landscape to refine and validate your idea.</p>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="item second-item">
                    <div className="number">
                      <h6>2</h6>
                    </div>
                    <div className="icon">
                      <img src={icon04} alt="" />
                    </div>
                    <h4>Business Planning</h4>
                    <p>Utilize the business planning tools on InvestaConnect to create a comprehensive business plan. Define your business goals, outline your revenue model, and detail your marketing strategy. Include financial projections and budgeting to demonstrate the feasibility and potential profitability of your idea.</p>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="item">
                    <div className="icon">
                      <img src={icon06} alt="" />
                    </div>
                    <h4>Network and Collaboration</h4>
                    <p>Leverage the InvestaConnect community to connect with potential collaborators, mentors, and investors. Seek feedback on your business idea from experts and peers to refine your concept further. Engage in discussions, join relevant groups, and participate in events to expand your network and gather insights for successful implementation of your business idea.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
      )} 
    

      <Footer />
    </>
  );
}

export default ItemDetail;
