import React,{useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddProduct=()=>{
    const [name,setName]=useState("");
    const [price,setPrice]= useState("");
    const [success,setSuccess]= useState("");
    const [error, setError]= useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setSuccess("");
        setError("");

        const token = localStorage.getItem("token");
        if(!token) {
            navigate("/");
            return;
        }
        try{
            const res= await axios.post("http://localhost:8000/products",
                {name,price:parseFloat(price)},
                {headers:{Authorization:`Bearer ${token}`}}
            );
            if (res.data.success){
                setSuccess("Product Added Successfully");
                setName("");
                setPrice("");
            }

        } catch (err) {
            console.error(err);
            setError("Failed to add product.")
        }
    };


    return (
        <div className="ADDPRODUCT">
            <h1 className="Head">Add Product</h1>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="Name">Name:</label>
                    <input type="text" value={name} onChange={(e)=> setName(e.target.value)} required />
                </div>
                
                <div>
                    <label htmlFor="">Price:</label>
                    <input type="number" value={price} onChange={(e)=> setPrice(e.target.value)} required />
                </div>

                <button type="submit">Add Product</button>
            </form>

            {success && <p>{success}</p>}
            {error && <p>{error}</p>}



        </div>
    );
};

export default AddProduct;