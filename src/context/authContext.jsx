import { createContext,useState,useContext } from "react";
import api from '../api/axios'
import { CartContext } from "./cartContext";

export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const [token,setToken]=useState(localStorage.getItem("token")||null);
    const[isLogged,setisLogged]=useState(!!localStorage.getItem("token"));
    const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
//   const {clearCart}=useContext(CartContext)
    const login=async(username, password)=>{
        try{
       const res= await api.post("/auth/login",{username,password})

       const data= res.data;

       if(data.token){
        setToken(data.token);
        const fakeuser={id:username,username};
        setUser(fakeuser)
        localStorage.setItem("user", JSON.stringify(fakeuser));
        localStorage.setItem("token",data.token);
        setisLogged(true)
         return { success: true };
       }
       return { success: false, message: "No token received" };
    }
    catch{
        return { success: false, message: "Invalid username or password" };
    }
    }

    const logout=()=>{
        setToken(null);
        setisLogged(false);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        // clearCart();
    }
return(
    <AuthContext.Provider value={{token,login,logout,isLogged,user}}>
        {children}
    </AuthContext.Provider>
)
}