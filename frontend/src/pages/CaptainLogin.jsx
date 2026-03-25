import React from 'react';
import { Link } from "react-router-dom";

const CaptainLogin = () => {
    const[email,setEmail] = React.useState('');
    const[password,setPassword] = React.useState('');
    const[captainData,setCaptainData] = React.useState({});
    const submithandler = (e) => {
        e.preventDefault();
        setCaptainData({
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
            <img className="w-30 h-10 mb-5" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTmbcgc0noBb4tC9FhAFgjNiLJKz8JqILR-w&s"></img>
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
                    <p className ='text-center'>Join a fleet? <Link to='/captain-signup' className='text-blue-600'>Register as a captain</Link></p>
            </form>
            </div>
            <div>
                <Link to ='/login' className="bg-[#10b461] flex items-center justify-center text-white font-semibold mb-7 rounded border border-gray-300 px-4 py-2 text-lg w-full placeholder:text-base">Sign in as User
                </Link>
            </div>
        </div>
    );
};

export default CaptainLogin;