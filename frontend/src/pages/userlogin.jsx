import React from 'react';
import { Link } from "react-router-dom";

const UserLogin = () => {
    const[email,setEmail] = React.useState('');
    const[password,setPassword] = React.useState('');
    const[userData,setUserData] = React.useState({});
    const submithandler = (e) => {
        e.preventDefault();
        setUserData({
            email:email,
            password:password
        });
        console.log(email,password);
        setEmail('');
        setPassword('');
    }
    return (
        <div className="p-7 h-screen flex flex-col justify-between">         
            <div>
            <img className ="w-16 mb-5" src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"></img>
                <form onSubmit ={(e) => submithandler(e)} className="my-10 text-sm">
                    <h3 className="text-lg font-medium mb-2">Whats your email </h3>
                    <input 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-lg w-full placeholder:text-base"
                    type="email" 
                    placeholder="abc@gmail.com" />
                    <h3 className="text-lg font-medium mb-2">Enter Password</h3>
                    <input 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-lg w-full placeholder:text-base"
                    type="password" 
                    placeholder="password" />
                    <button className="bg-[#111] text-white font-semibold mb-7 rounded border border-gray-300 px-4 py-2 text-lg w-full placeholder:text-base">Login</button>
                    <p className ='text-center'>New Here? <Link to='/signup' className='text-blue-600'>Create new account</Link></p>
            </form>
            </div>
            <div>
                <Link to ='/captain-login' className="bg-[#10b461] flex items-center justify-center text-white font-semibold mb-7 rounded border border-gray-300 px-4 py-2 text-lg w-full placeholder:text-base">Sign in as Captain
                </Link>
            </div>
        </div>
    );
};

export default UserLogin;