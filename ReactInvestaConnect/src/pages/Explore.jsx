import React,{ useState,useEffect } from 'react';
import featured01 from '../assets/images/featured-01.jpg'
import featured02 from '../assets/images/featured-02.jpg'
import featured03 from '../assets/images/featured-03.jpg'
import featured04 from '../assets/images/featured-04.jpg'
import author from '../assets/images/author.jpg'
import author2 from '../assets/images/author-02.jpg'
import author3 from '../assets/images/author-03.jpg'
import discover03 from '../assets/images/discover-03.jpg'
import discover04 from '../assets/images/discover-04.jpg'
import discover05 from '../assets/images/discover-05.jpg'
import discover06 from '../assets/images/discover-06.jpg'
import DateDisplay from '../Components/DateFormat';
import { Link } from 'react-router-dom';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Header from "../Components/Header/Header"
import Footer from "../Components/Footer/Footer"
import { CreatorApi } from '../ClassApi/CreatorIdeaApi';
import { UserStateContext } from '../Context/AuthContext';
import UserList from '../Components/UserList';
const Explore = () => {
  const [creatorList,setCreatorList]=useState()
  const {user} = UserStateContext();
  console.log(user)
  useEffect(() => {
    document.title = "InvestaConnect | Explore"; 

    const fetchCreatorList =async ()  =>{

       const response = await CreatorApi.ideaList()
       console.log(response)
       return setCreatorList(response.data);
    }

    fetchCreatorList();
  }, []);
  console.log(user.user_role);
   console.log(creatorList);
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };
  return (
    <div className='discoverPage'>
      <Header/>
      <div class="page-heading">
        <div class="container">
          <div class="row">
            <div class="col-lg-12">
              <h6><em>InvestaConnect</em></h6>
              <h2>Discover Some Top Ideas</h2>
            </div>
          </div>
        </div>
        <div class="featured-explore">
          <div class="container-fluid">
            <div class="row">
              <div class="col-lg-12">
              <Carousel responsive={responsive} centerMode={true} autoPlay={true} autoPlaySpeed={2000} infinite={true}>
              {Array.isArray(creatorList) && creatorList.map((creator, index) => (

                  <div class="item">
                    <div class="thumb">
                      <img src={`http://localhost:8000/${creator.display_image}`} alt="" style={{height:'20rem',width:'30rem'}} />
                      <div class="hover-effect">
                        <div class="content">
                          <h4>{creator.title}</h4>
                          <span class="author">
                            <img src={author} alt="" />
                            <h6>Creator<br/><a href="#">@{creator.creator_name}</a></h6>
                          </span>
                        </div>
                      </div>
                    </div>
                 
                  </div>
                 ))}  
                  {/* <div class="item">
                    <div class="thumb">
                      <img src={featured02} alt="" />
                      <div class="hover-effect">
                        <div class="content">
                          <h4>Bored Ape Kennel Club</h4>
                          <span class="author">
                            <img src={author} alt="" />
                            <h6>Creator<br/><a href="#">@InvestaConnect</a></h6>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="item">
                    <div class="thumb">
                      <img src={featured03} alt="" />
                      <div class="hover-effect">
                        <div class="content">
                          <h4>Genesis Club by KMT</h4>
                          <span class="author">
                            <img src={author} alt="" />
                            <h6>Creator<br/><a href="#">@InvestaConnect</a></h6>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="item">
                    <div class="thumb">
                      <img src={featured04} alt="" />
                      <div class="hover-effect">
                        <div class="content">
                          <h4>Crypto Aurora Guy</h4>
                          <span class="author">
                            <img src={author} alt=""/>
                            <h6>Creator<br/><a href="#">@InvestaConnect</a></h6>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="item">
                    <div class="thumb">
                      <img src={featured04} alt="" />
                      <div class="hover-effect">
                        <div class="content">
                          <h4>Crypto Aurora Guy</h4>
                          <span class="author">
                            <img src={author} alt=""/>
                            <h6>Creator<br/><a href="#">@InvestaConnect</a></h6>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div> */}
               
   
                </Carousel>;
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="discover-items">
        <div class="container">
          <div class="row">
            <div class="col-lg-5">
              <div class="section-heading">
                <div class="line-dec"></div>
                <h2>Discover Some Of Our <em>Ideas</em>.</h2>
              </div>
            </div>
            <div class="col-lg-7">
              <form id="search-form" name="gs" method="submit" role="search" action="#">
                <div class="row">
                  <div class="col-lg-4">
                    <fieldset>
                        <input type="text" name="keyword" class="searchText" placeholder="Type Something..." autocomplete="on" required />
                    </fieldset>
                  </div>
                  <div class="col-lg-3">
                    <fieldset>
                        <select name="Category" class="form-select" aria-label="Default select example" id="chooseCategory" onchange="this.form.click()">
                            <option selected>All Categories</option>
                            <option type="checkbox" name="option1" value="Music">Music</option>
                            <option value="Digital">Digital</option>
                            <option value="Blockchain">Blockchain</option>
                            <option value="Virtual">Virtual</option>
                        </select>
                    </fieldset>
                  </div>
                  <div class="col-lg-3">
                    <fieldset>
                        <select name="Price" class="form-select" aria-label="Default select example" id="chooseCategory" onchange="this.form.click()">
                            <option selected>Available</option>
                            <option value="Ending-Soon">Ending Soon</option>
                            <option value="Coming-Soon">Coming Soon</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </fieldset>
                  </div>
                  <div class="col-lg-2">                        
                    <fieldset>
                        <button class="main-button">Search</button>
                    </fieldset>
                  </div>
                </div>
              </form>
            </div>
            {Array.isArray(creatorList) && creatorList.map((creator, index) => (
                                <div className="col-lg-3 " key={index}>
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
                                            <div c  lassName="col-lg-12">
                                                <div className="main-button">
                                                    <Link to={`/detail/${creator.id}`}>View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
            
            
          
          </div>
        </div>
      </div>
      <div class="top-seller">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="section-heading">
            <div class="line-dec"></div>
            <h2>Our Top Creators This Week.</h2>
          </div>
        </div>
            <UserList user_role={user.user_role}/>
          
          
        
        
      </div>
    </div>
  </div>
      <Footer />
    </div>
    
  )
}

export default Explore