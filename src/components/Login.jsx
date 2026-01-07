import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () =>{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const auth = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = auth.login(email, password);
        if(success){
            navigate("/dashboard");
        }
        else{
            alert("Invalid credentials");
        }
    };
    return(
        <>
        <form onSubmit={handleSubmit} action="">
            <h2>Login</h2>
            <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>

            <button type="submit">Login</button>
            
        </form>
        <p>Already Have an account </p><button type="button" onClick={() => navigate("/signup")}>Signup</button>
        </>
    );
};
export default Login;