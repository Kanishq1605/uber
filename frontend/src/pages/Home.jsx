import React from 'react';
import { Link } from "react-router-dom";
const Home = () => {
    return (
        <div>
            <div className="bg-cover bg-center bg-[url(https://images.unsplash.com/photo-1538563188159-070c4db2bc65?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYWZmaWMlMjBsaWdodHxlbnwwfHwwfHx8MA%3D%3D)] h-screen w-full pt-8 bg-red-400 flex flex-col justify-between">
                <img className ="w-16 ml-10" src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"></img>
                <div className="bg-white py-4 pb-7 px-4">
                    <h2 className = "text-3xl font-bold">Get started with Uber</h2>
                    <Link to='/login' className ="flex items-center justify-center w-full bg-black text-white py-3 rounded mt-4" >Continue</Link>
                </div>
            </div>
        </div>
    );
};

export default Home;