import React,{useEffect,useState} from 'react'
import { CreatorApi } from '../ClassApi/CreatorIdeaApi';
import author from '../assets/images/author.jpg'
import DateDisplay from '../Components/DateFormat'
import { Link } from 'react-router-dom';
const IdeaList = () => {

  const [creatorList,setCreatorList]=useState()
  
  useEffect(() => {

    const fetchCreatorList =async ()  =>{

       const response = await CreatorApi.ideaList()
       console.log(response)
       return setCreatorList(response.data);
    }

    fetchCreatorList();
  }, []);

  return (
    <>
       <div className="row">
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
    </>
  )
}

export default IdeaList