// createContext = used to create a global store context
// useContext = used to read data from the global store 
// useState -> used to store and update the data 
import { createContext , useState } from "react";


export const AuthContext = createContext();// AuthContext held the logged in and logged out data 
// Save the user data in local Storage 
export const AuthProvider = ({children}) =>{
    const [user , setUser] = useState(JSON.parse(localStorage.getItem("user")));


const signup = (email, password) => {
    const userData = {email, password};
    localStorage.setItem("user",JSON.stringify(userData));
    alert("Signup Successful");
};

const login = (email, password) =>{
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if(storedUser && storedUser.email === email && storedUser.password === password){
        localStorage.setItem("token","fake-jwt-token");
        setUser(storedUser);
        return true;
    }
    return false;
};
const logout  = () =>{
    localStorage.removeItem("token");
    setUser(null);
}

const isAuthenticated = () =>{
    return !!localStorage.getItem("token");
}

return(
    <AuthContext.Provider value = {{user,signup,login,logout,isAuthenticated}}>
        {children}
    </AuthContext.Provider>
);
};
