import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const Signup = () =>{
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const auth = useAuth();
    const Navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        auth.signup(email,password);
        Navigate("/login");
    };


    return (
        <form onSubmit={handleSubmit} action="">
            <h2>Signup</h2>
            <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)}/>
            <button type = "submit">SignUp</button>
        </form>
    );
};
export default Signup;