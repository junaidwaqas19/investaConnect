import axiosClient from "../axios-client";
export class GetUserApi {
  
  static async GetUserById(id){
    try{
      console.log('axios get ')
       const response =await axiosClient.get(`/userGetById/${id}`);
       console.log(response)
        
       return response.data;
       
    }catch (error){
      console.error('Error:',error);
    }
  }


}
