import axiosClient from "../axios-client";
export class CreatorApi {
  
  static async ideaList(){
    try{
       const response =await axiosClient.get('/createIdeas');
        
       return response.data;
       console.log()
    }catch (error){
      console.error('Error:',error);
    }
  }

  static async creatorById(id){
    try{
        const response =await axiosClient.get(`/ideasByCreator/${id}`);
         
        return response.data;
        
     }catch (error){
       console.error('Error:',error);
     }       
  }
  
  

}