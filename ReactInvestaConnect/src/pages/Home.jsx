import Header from "../Components/Header/Header"
import Footer from "../Components/Footer/Footer"
import banner1 from '../assets/images/banner-01.png'
import banner2 from '../assets/images/banner-02.png'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { Link } from 'react-router-dom';

import icon01 from '../assets/images/icon-01.png'
import icon02 from '../assets/images/icon-02.png'
import icon03 from '../assets/images/icon-03.png'
import icon04 from '../assets/images/icon-04.png'
import icon05 from '../assets/images/icon-05.png'
import icon06 from '../assets/images/icon-06.png'
import author from '../assets/images/author.jpg'
import market01 from '../assets/images/market-01.jpg'
import collection01 from '../assets/images/collection-01.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { UserStateContext } from '../Context/AuthContext';
import axiosClient from '../axios-client';
import DateDifferenceDisplay from '../Components/DateDifference';
const Home = () => {
  const { user } = UserStateContext();
  const [currentIdeaList, setCurrentIdeaList] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "InvestaConnect | Home";
    const fetchCurrentList = async () => { 
      setLoading(true);
      try {
        const response = await axiosClient.get(`/current-idea-list`);
        console.log(response.data.data);
        setCurrentIdeaList(response.data.data);
      } catch (error) {
        console.error('Error fetching current idea list:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user.user_role === 'investor') {
      fetchCurrentList();       
    }
  }, [user.user_role]);

  const [filter, setFilter] = useState('*'); // State to track current filter

  // Sample market items data
  const marketItems = [
    {
      id: 1,
      title: 'Music Art Super Item',
      category: 'msc',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '2.03 ETH',
      usdAmount: '$8,240.50',
      endsIn: '4D 08H 15M 42S',
      endDate: '(July 24th, 2022)'
    },
    {
      id: 2,
      title: 'Digital Crypto Artwork',
      category: 'dig',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '2.03 ETH',
      usdAmount: '$7,200.50',
      endsIn: '2D 06H 30M 25S',
      endDate: '(July 26th, 2022)'
    },
    {
      id: 3,
      title: 'Blockchain Item One',
      category: 'blc',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '3.64 ETH',
      usdAmount: '$6,600.00',
      endsIn: '6D 05H 40M 50S',
      endDate: '(July 28th, 2022)'
    },
    {
      id: 4,
      title: 'Virtual Currency Art',
      category: 'vtr',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '2.44 ETH',
      usdAmount: '$8,800.50',
      endsIn: '3D 05H 20M 58S',
      endDate: '(July 14th, 2022)'
    },
    {
      id: 5,
      title: 'Digital Art Item',
      category: 'vrt dig',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '2.50 ETH',
      usdAmount: '$8,400.50',
      endsIn: '4D 08H 32M 18S',
      endDate: '(July 16th, 2022)'
    },
    {
      id: 6,
      title: 'Blockchain Music Design',
      category: 'msc blc',
      image: market01,
      authorName: 'Liberty Artist',
      authorHandle: '@InvestaConnect',
      bidAmount: '2.44 ETH',
      usdAmount: '$8,200.50',
      endsIn: '5D 10H 22M 24S',
      endDate: '(July 18th, 2022)'
    }
  ];

  // Function to handle filter change
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  return (
    <>
      <Header/>
      <div className="main-banner">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 align-self-center">
              <div className="header-text">
                <h6>Welcome to <em>InvestaConnect</em></h6>
                <h2>Connecting Investors, Empowering Futures.</h2>
                <p>InvestaConnect: Your gateway to seamless investing. Discover opportunities, connect with experts, and take charge of your financial future—all in one powerful app. Join a community of investors and unlock your potential with InvestaConnect</p>
                {user.user_role==='investor'&&(
                <div className="buttons">
                
                  <div className="main-button">
                    <Link to={"/explore"}>Explore Top Ideas</Link>
                  </div>                
                </div>
                )}  
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              
              <Carousel showThumbs={false} autoPlay={true} showIndicators={false} showStatus={false}>
                <div className="item">
                  <img src={banner1} alt="banner1" />
                </div>
                <div className="item">
                  <img src={banner2} alt="" />
                </div>
              </Carousel>
              
            </div>
          </div>
        </div>
      </div>
      <div class="categories-collections">
        <div class="container">
          <div class="row">
            <div class="col-lg-12">
              <div class="categories">
                <div class="row">
                  <div class="col-lg-12">
                    <div class="section-heading">
                      <div class="line-dec"></div>
                      <h2>Browse Through Our <em>Categories</em> Here.</h2>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon01} alt=""/>
                      </div>
                      <h4>Technology</h4>
                      <div class="icon-button">
                        <a href="#"> <FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon02} alt=""/>
                      </div>
                      <h4>E-commerce</h4>
                      <div class="icon-button">
                        <a href="#"><FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon03} alt=""/>
                      </div>
                      <h4>Health</h4>
                      <div class="icon-button">
                        <a href="#"><FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon04} alt=""/>
                      </div>
                      <h4>Real Estate</h4>
                      <div class="icon-button">
                        <a href="#"><FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon05} alt=""/>
                      </div>
                      <h4>Finance </h4>
                      <div class="icon-button">
                        <a href="#"><FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-2 col-sm-6">
                    <div class="item">
                      <div class="icon">
                        <img src={icon06} alt=""/>
                      </div>
                      <h4>Art and Design</h4>
                      <div class="icon-button">
                        <a href="#"><FontAwesomeIcon icon={faAngleRight} /></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {user.user_role==='investor'&&(
                <div class="col-lg-12">
                  <div class="collections">
                    <div class="row">
                      <div class="col-lg-12">
                        <div class="section-heading">
                          <div class="line-dec"></div>
                          <h2>Explore Some Hot <em>Collections</em></h2>
                        </div>
                      </div>
                      <div class="col-lg-12">
                        <div class="hotCollectionHome">
                          <div class="item">
                            <img src={collection01} alt=""/>
                            <div class="down-content">
                              <h4>Bored Ape Kennel Club</h4>
                              <span class="collection">Items In Collection:<br/><strong>324/324</strong></span>
                              <span class="category">Category:<br/><strong>Visual Art</strong></span>
                              <div class="main-button">
                                <Link to={'/explore'}>Explore Bored Ape</Link>
                              </div>
                            </div>
                          </div>
                          <div class="item">
                            <img src={collection01} alt=""/>
                            <div class="down-content">
                              <h4>Genesis Collective Statue</h4>
                              <span class="collection">Items In Collection:<br/><strong>380/394</strong></span>
                              <span class="category">Category:<br/><strong>Music Art</strong></span>
                              <div class="main-button">
                                <Link to={'/explore'}>Explore Genesis</Link>
                              </div>
                            </div>
                          </div>
                          <div class="item">
                            <img src={collection01} alt=""/>
                            <div class="down-content">
                              <h4>Worldwide Artwork Ground</h4>
                              <span class="collection">Items In Collection:<br/><strong>426/468</strong></span>
                              <span class="category">Category:<br/><strong>Blockchain</strong></span>
                              <div class="main-button">
                                <Link to={'/explore'}>Explore Worldwide</Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div> 
                  </div>
                </div>
            )} 
          </div>
        </div>
      </div>
      {user.user_role==='creator'&&(
      <div class="create-nft">
        <div class="container">
          <div class="row">
            <div class="col-lg-8">
              <div class="section-heading">
                <div class="line-dec"></div>
                <h2>Create and List Your IDEAS on the InvestaConnect Platform.</h2>
              </div>
            </div>
            <div class="col-lg-4">
              <div class="main-button">
                <Link to={'/create'}>Create Your IDEA Now</Link>
              </div>
            </div>
            <div class="col-lg-4">
              <div class="item first-item">
                <div class="number">
                  <h6>1</h6>
                </div>
                <div class="icon">
                  <img src={icon02} alt=""/>
                </div>
                <h4>Idea Development</h4>
                <p>Begin by outlining your business concept. Define the problem your idea solves, identify your target audience, and consider the unique value proposition of your business. Use InvestaConnect's resources to research market trends, customer needs, and competitor landscape to refine and validate your idea.</p>
              </div>
            </div>
            <div class="col-lg-4">
              <div class="item second-item">
                <div class="number">
                  <h6>2</h6>
                </div>
                <div class="icon">
                  <img src={icon04} alt=""/>
                </div>
                <h4>Business Planning</h4>
                <p>Utilize the business planning tools on InvestaConnect to create a comprehensive business plan. Define your business goals, outline your revenue model, and detail your marketing strategy. Include financial projections and budgeting to demonstrate the feasibility and potential profitability of your idea.</p>
              </div>
            </div>
            <div class="col-lg-4">
              <div class="item">
                <div class="icon">
                  <img src={icon06} alt=""/>
                </div>
                <h4>Network and Collaboration</h4>
                <p>Leverage the InvestaConnect community to connect with potential collaborators, mentors, and investors. Seek feedback on your business idea from experts and peers to refine your concept further. Engage in discussions, join relevant groups, and participate in events to expand your network and gather insights for successful implementation of your business idea.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
     )} 
     {user.user_role==='investor' &&(
      <div className="currently-market">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="section-heading">
              <div className="line-dec"></div>
              <h2><em>Items</em> Currently In The List.</h2>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="filters">
              <ul>
                <li onClick={() => handleFilterChange('*')} className={filter === '*' ? 'active' : ''}>All</li>
                <li onClick={() => handleFilterChange('.msc')} className={filter === '.msc' ? 'active' : ''}>Technology</li>
                <li onClick={() => handleFilterChange('.dig')} className={filter === '.dig' ? 'active' : ''}>E-commerce</li>
                <li onClick={() => handleFilterChange('.blc')} className={filter === '.blc' ? 'active' : ''}>Health</li>
                <li onClick={() => handleFilterChange('.vtr')} className={filter === '.vtr' ? 'active' : ''}>Real Estate</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="row grid">
              
              {loading ? (
                  <div>Loading...</div>
                ) : (
                  Array.isArray(currentIdeaList) && currentIdeaList.map((item, index) => (
                    <div key={item.id} className={`col-lg-6 currently-market-item all ${item.category}`}>
                      <div className="item">
                        <div className="left-image">
                          <img src={`http://localhost:8000/${item.display_image}`} alt={item.title} style={{ borderRadius: '20px', minWidth: '195px' }} />
                        </div>
                        <div className="right-content">
                          <h4>{item.title}</h4>
                          <span className="author">
                            <img src={author} alt="Author" style={{ maxWidth: '50px', borderRadius: '50%' }} />
                            <h6>{item.creator_name}<br /><a href="#">{item.creator_name}</a></h6>
                          </span>
                          <div className="line-dec"></div>
                          <span className="bid">
                            Current Bid<br /><strong>{item.royalities}</strong><br /><em>({item.price})</em>
                          </span>
                          <span className="ends">
                            Ends In<br /><strong><DateDifferenceDisplay 
                            startDate={item.dateTime} 
                            endDate={item.ideaCompletionDate} 
                          /></strong><br /><em>({item.ideaCompletionDate})</em>
                          </span>
                          <div className="text-button">
                            <Link to={`/detail/${item.id}`}>View Item Details</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
            </div>
          </div>
        </div>
      </div>
      </div>
     )}
      <Footer />
    </>
  )
}

export default Home