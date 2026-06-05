import axios from "axios";


export async function register({username,email,password}){
    try{
        const response=await axios.post("http://localhost:3000/api/auth/register",{
            username,email,password
           },{withCredentials:true});
    }catch(error){
        console.log(error);
    }
   return response.data;
}


export async function login({email,password}){
    try{
        const response=await axios.post("http://localhost:3000/api/auth/login",{
            email,password
           },{withCredentials:true});
    }catch(error){
        console.log(error);
    }
   return response.data;
}


export async function logout(){
    try{
        const response=await axios.get("http://localhost:3000/api/auth/logout",{withCredentials:true});
    }catch(error){
        console.log(error);
    }
   return response.data;    
}