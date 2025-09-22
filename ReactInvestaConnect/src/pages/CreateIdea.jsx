import React,{useState} from 'react'
import Header from "../Components/Header/Header"
import Footer from "../Components/Footer/Footer"
import { useEffect } from 'react';
import author2 from '../assets/images/author-02.jpg'
import createyours from '../assets/images/create-yours.jpg'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { UserStateContext } from '../Context/AuthContext';
import axiosClient from '../axios-client';
import { toast } from '../services/sweet-alert';
import Modal from '../Components/Modal/Modal';
const CreateIdea = () => {
  const {user} = UserStateContext();
  const [loading, setLoading] = useState(false);  
  const {id} =useParams();
  const navigate = useNavigate();
  console.log(user);
  const [createIdea,setCreateIdea]=useState({
      ...(id ? { id } : {}),
      title:'',
      description:'',
      username:'',
      price:'',
      royalities:'',
      image: null,
      image_url: null,
      ideaCompletionDate: '',
       
});
const onImageChoose = (ev) => {
  const file = ev.target.files[0];
  console.log(file)
  const reader = new FileReader();
    reader.onload = () => {
    setCreateIdea({
      ...createIdea,
      image: file,
      image_url: reader.result,
    });
    ev.target.value = '';
  };
  reader.readAsDataURL(file);
};
const [isModalOpen, setIsModalOpen] = useState(false);
const [errors, setErrors] = useState([]);



const handleSubmit = async (event) => {
  event.preventDefault();
  let payload = {
    ...createIdea
  };

  if (payload.image) {
    payload.image = payload.image_url;
  } else {
    payload.image = "";
    payload.display_image = "";
  }

  delete payload.image_url;
  console.log(payload);

  try {
    let response;
    if (id) {
      response = await axiosClient.put(`/createIdeas/${id}`, payload);
    } else {
      response = await axiosClient.post('/createIdeas', payload);
    }
    console.log(response);

    if (response.status === 200) {
      if (id) {
        toast('success', 'Your idea updated Successfully!');
      } else {
        toast('success', 'New Idea saved Successfully!');
      }
      navigate('/user');
    }
  } catch (error) {
    console.error('Error submitting data:', error);

    if (error.response && error.response.data.errors) {
      const errorResponse = error.response.data.errors;
      
      // Collect error messages from the response
      const errorMessages = Object.keys(errorResponse).reduce((messages, key) => {
        return messages.concat(errorResponse[key]);
      }, []);

      setErrors(errorMessages);
      setIsModalOpen(true); // Open the modal to show errors
    } else {
      console.error('An error occurred:', error);
    }
  }
};



const closeModal = () => {
  setIsModalOpen(false);
  setErrors([]);
};


  useEffect(() => {
    document.title = "InvestaConnect | Create"; 
    const fetchIdea = async () => {
      try {
        const response = await axiosClient.get(`/createIdeas/${id}`);
        console.log(response.data)
        setCreateIdea(response.data.data);
      }catch{ 
         console.error('An error occurred:', error);
      }
    };

    if (id) {
      fetchIdea();
    }
    
  },[id]);
  console.log(createIdea)
  const categoryOptions = [
    { value: "technology", label: "Technology" },
    { value: "e-commerce", label: "E-commerce" },
    { value: "health-care", label: "Health" },
    { value: "finance", label: "Finance" },
    { value: "real-state", label: "Real State" },
    { value: "art-and-design", label: "Art And Design" }
  ];
  return (
   <>
      <Header  />
      
      <div class="page-heading normal-space">
        <div class="container">
          <div class="row">
            <div class="col-lg-12">
              <h6><em>InvestaConnect</em></h6>
              <h2>Create Your Idea Now.</h2>

              {user.user_role==='investor' &&(
                  <div class="buttons">
                    <div class="main-button">
                      <Link to="/explore">Explore Our Ideas</Link>
                    </div>
                  </div>
               ) }
            </div>
          </div>
        </div>
      </div>
      <div class="item-details-page">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="section-heading">
            <div class="line-dec"></div>
            <h2>Apply For <em>Your Idea</em> Here.</h2>
          </div>
        </div>
        <div class="col-lg-12">
          
        <form id="contact" onSubmit={handleSubmit} encType="multipart/form-data"    method="post">
          <div class="row">
            <div class="col-lg-4">
              <fieldset>
                <label for="title">Idea Title</label>
                <input type="text" name="title" onChange={(ev) => setCreateIdea({ ...createIdea, title: ev.target.value })} id="title" placeholder="Ex. Lyon King" value={createIdea.title || ''} autocomplete="on"  />
              </fieldset>
            </div>
            <div class="col-lg-4">
              <fieldset>
                <label for="description">Description For Idea</label>
                <input type="text" name="description" id="description" onChange={(ev) => setCreateIdea({ ...createIdea, description: ev.target.value })} value={createIdea.description ||''} placeholder="Give us your idea" autocomplete="on"  />
              </fieldset>
            </div>            
            <div class="col-lg-6">
              <fieldset>
                <label for="price">Price Of Idea</label>
                <input type="text" name="price" id="price" placeholder="Price depends on quality. Ex. 0.06 ETH" onChange={(ev) => setCreateIdea({ ...createIdea, title: ev.target.value })} value={createIdea.price || ''} autocomplete="on"  />
              </fieldset>
            </div>
            <div class="col-lg-4">
                <fieldset>
                  <label for="category">Category</label>
                  <br/>
                  <select
  id="category"
  name="category"
  value={createIdea.category || ''}
  onChange={(ev) => setCreateIdea({ ...createIdea, category: ev.target.value })}
>
  <option value="">Select a category</option>
  {categoryOptions.map(option => (
    <option key={option.value} value={option.value}>{option.label}</option>
  ))}
</select>







                </fieldset>
            </div>
            <div class="col-lg-6">
              <fieldset>
                <label for="royalties">Royalties</label>
                <input type="text" name="royalities"  onChange={(ev) => setCreateIdea({ ...createIdea, royalities: ev.target.value })} id="royalties" placeholder="Common royalties 1-25%" autocomplete="on" value={createIdea.royalities||''} />
              </fieldset>
            </div>
            <div class="col-lg-4">
              <fieldset>
                <label for="file">Your File</label>
                <input type="file" id="file" name="myfiles[]" onChange={onImageChoose} multiple />
              </fieldset>
            </div>
                       
            <div class="col-lg-6">
              <fieldset>
                <label for="ideaCompletionDate">Idea Completion </label>
                <input type="date" id="ideaCompletionDate" name="ideaCompletionDate" onChange={(ev) => setCreateIdea({ ...createIdea, ideaCompletionDate: ev.target.value })} value={createIdea.ideaCompletionDate||''} />
              </fieldset>
            </div>
            

            <div class="col-lg-8">
              <fieldset>
                <button type="submit" id="form-submit" class="orange-button">Publish</button>
              </fieldset>
            </div>
          </div>
        </form>



        </div>
        <div class="col-lg-12">
          <div class="section-heading">
            <div class="line-dec"></div>
            <h2>This Is <em>Your Idea</em> Preview.</h2>
          </div>
        </div>
        <div class="col-lg-7">
          <div class="left-image">
            <img src={createyours} alt="" />
          </div>
        </div>
        <div class="col-lg-5 align-self-center">
          <h4>{createIdea.title}</h4>
          <span class="author">
            <img src={author2} alt=""  />
            <h6>Kataleya Smithee<br/><a href="#">@kataleey</a></h6>
          </span>
          <p>{createIdea.description}</p>
          <div class="row">
            <div class="col-3">
              <span class="bid">
                Current Bid<br/><strong>{createIdea.royalities}</strong><br/><em>({createIdea.price})</em>
              </span>
            </div>
            <div class="col-4">
              <span class="owner">
                Category<br/><strong>{createIdea.category}</strong><br/><em>(@{createIdea.category})</em>
              </span>
            </div>
            <div class="col-5">
              <span class="ends">
                Ends In<br/><strong>3D 05H 20M 58S</strong><br/><em>({createIdea.ideaCompletionDate})</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
      <Footer /><Modal isOpen={isModalOpen} onClose={closeModal} errors={errors} />
   </>
  )
}

export default CreateIdea