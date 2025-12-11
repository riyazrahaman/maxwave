import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/FoodService";
import { addToCart, getCart } from "../service/CartService";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) =>{

    const [foodList,setFoodList] = useState([]);
    const [quantity,setQuantity] = useState({});
    const [token,setToken] = useState("");

    const increaseQty = async (foodId) => {
        setQuantity((prev) => ({...prev, [foodId] : (prev[foodId] || 0)+1}));
        await addToCart(foodId,token);
    };

    const decreaseQty = async (foodId) => {
        setQuantity((prev) => ({...prev, [foodId] : prev[foodId] > 0 ? prev[foodId]-1 : 0}));
        await removeFromCart(foodId,token)
    };
    
    const removeFromCart = (foodId) => {
        setQuantity((prevQuan)=>{
            const updatedQuan = {...prevQuan};
            delete updatedQuan[foodId];
            return updatedQuan;
        })
    };

    const loadCartData = async (token) =>{
        const items = await getCart(token);
        setQuantity(items);
    };

    const contextValue = {
        foodList,
        increaseQty,
        decreaseQty,
        quantity,
        setQuantity,
        removeFromCart,
        token,
        setToken,
        loadCartData
    };

    useEffect(()=>{
        async function loadData() {
            const data = await fetchFoodList();
            setFoodList(data);
            if(localStorage.getItem('token')){
                setToken(localStorage.getItem('token'));
               await loadCartData(localStorage.getItem("token"));
            }
        }
        loadData();
    },[]);

    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
};