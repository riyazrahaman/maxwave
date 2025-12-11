import axios from "axios";

const API_URL = 'http://localhost:8080/api/cart';

export const addToCart = async(foodId , token) =>{
    try{
        await axios.post(API_URL,{foodId},{headers: {"Authorization" : `Bearer ${token}`}});
    }catch(error){
        console.log("Error While Adding Cart Item");
    }
};

export const removeQtyFromCart = async(foodId , token) =>{
    try{
        await axios.post(API_URL+"/remove",{foodId},{headers: {"Authorization" : `Bearer ${token}`}});
    }catch(error){
        console.log("Error While Removing Cart Item");
    }
};

export const getCart = async(token) =>{
    try{
        const response = await axios.get(API_URL,{headers: {"Authorization" : `Bearer ${token}`}});
        return response.data.items;
    }catch(error){
        console.log("Error While Loading Cart Item");
    }
};