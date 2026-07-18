import { createContext ,useState} from "react";

// setup out blank store
export const MyStore=createContext();

// make a provider of our store who handle our data and serves to the customer
export const ContextProvider=({children})=>{
   const [isCartOpen,setIsCartOpen]=useState(false);
    const [cartItems,setCartItems]=useState([]);
return <MyStore.Provider value={{isCartOpen,setIsCartOpen,cartItems,setCartItems}}>
    {children}
</MyStore.Provider>
}
