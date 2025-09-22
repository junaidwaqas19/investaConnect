import axiosClient from "../axios-client";
export class UserListApi {
  
  static async UserList(user_role){
    try{
       const response =await axiosClient.get(`/user_list/${user_role}`);
        
       return response.data;
       
    }catch (error){
      console.error('Error:',error);
    }
  }


  

}
