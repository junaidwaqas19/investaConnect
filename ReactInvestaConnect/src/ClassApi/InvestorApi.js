import axiosClient from "../axios-client";
export class InvestorApi {
  
  static async getInvestorsWithRoyalties(id){
    try{
       const response =await axiosClient.get(`/investor-requests/${id}`);
        console.log(response);
       return response;
       
    }catch (error){
      console.error('Error:',error);
    }
  }


  

}
