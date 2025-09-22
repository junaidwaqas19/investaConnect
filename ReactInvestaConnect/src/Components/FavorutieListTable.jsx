import React, { useState, useEffect } from 'react';
import { InvestorApi } from '../ClassApi/InvestorFavouriteApi';
import 'bootstrap/dist/css/bootstrap.min.css';
import axiosClient from '../axios-client';
import { toast } from '../services/sweet-alert';

const FavorutieListTable = () => {
  const [investorFav, setInvestorFav] = useState([]);

  useEffect(() => {
    document.title = "InvestaConnect | Explore";

    const fetchFavouriteList = async () => {
      try {
        const response = await InvestorApi.FavouriteList();
        setInvestorFav(response.data);
      } catch (error) {
        console.error('Error fetching favourite list:', error);
      }
    };

    fetchFavouriteList();
  }, []);
  
  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) {
      return;
    }
 
    try {
      await  axiosClient('/investorFavourites'); // Assuming this is the correct method to delete
      setInvestorFav(prevFavs => prevFavs.filter(fav => fav.id !== id)); // Update the state to remove the deleted item
      toast('success','Creator Idea Deleted From Your Favroute List');
    } catch (error) {
      console.error('Error deleting idea:', error);
    }
  };

  return (
    <div className="container my-4 p-4" style={{ backgroundColor: '#333', color: '#fff', borderRadius: '10px' }}>
      <h2 className="text-center mb-4">Favourite List Table</h2>
      {investorFav.length > 0 ? (
        <table className="table table-dark table-striped table-bordered table-hover">
          <thead>
            <tr>
              <th>#</th>
              <th>Idea Image</th>
              <th>Idea Title</th>
              <th>Creator Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {investorFav.map((fav, index) => (
              <tr key={fav.id}>
                <td>{index + 1}</td>
                <td><img src={`http://localhost:8000/${fav.image}`} alt="" style={{ width: '150px', height: '100px' }} /></td>
                <td style={{ color: '#fff' }}>{fav.idea_title}</td>
                <td style={{ color: '#fff' }}>{fav.creator_name}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDeleteClick(fav.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No favourites found.</p>
      )}
    </div>
  );
}

export default FavorutieListTable;
