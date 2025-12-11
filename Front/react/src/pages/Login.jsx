import { useState } from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";


const Login =()=>{
    const navigate = useNavigate();
    const [email,setEmail]= useState("");
    const [password,setPassword]= useState("");
    const [error,setError]= useState("");
    
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError("");

        if(!email || !password){
            setError("Please enter email and password");
            return;
        }
        try{
            const response = await axios.post("http://localhost:8000/login",{
                email,
                password,
            });

            if(response.data.success){
                localStorage.setItem("token", response.data.token);
                navigate("/dashboard");
            } else{
                setError("Invalid credentials");
            }
        } catch(error){
            console.log(error);
            setError("Server error. Try again later.");n
        }
    };

    return (
        <div className="login-container" style={{maxWidth:"400px",margin:"50px auto"}}>
            <h2 className="Head">Login</h2>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="">Email/Username:</label>
                    <input type="text"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    placeholder="Enter email or username"
                    required />
                
                </div>
                <div>
                    <label htmlFor="">Password:</label>
                    <input type="password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    placeholder="Enter password"
                    required />
                </div>
                {error && <p style={{color:"red"}}>{error}</p>}
                <button type="submit">Login</button>
            </form>
            <p>
                <a href="/forgot-password">Forgot Password?</a>
            </p>
            <p>
                Create Account ?<Link to="/register">Register</Link>


            </p>

        </div>
    );


};


export default Login;