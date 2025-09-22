import axiosClient from "../axios-client";
export class InvestorApi {
  
  static async FavouriteList(){
    try{
       const response =await axiosClient.get('/investorFavourites');
        
       return response.data;
       
    }catch (error){
      console.error('Error:',error);
    }
  }

  
  

}
