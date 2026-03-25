import React from 'react';
import { Link } from 'react-router-dom';

const Usersignup = () => {
    const [email, setemail] = React.useState('');
    const [password, setpassword] = React.useState('');
    const [firstname, setfirstname] = React.useState('');
    const [lastname, setlastname] = React.useState('');
    const [userdata, setuserdata] = React.useState({});

    const submithandler = (e) => {
        e.preventDefault();

        const newUser = {
            fullname: {
                firstname: firstname,
                lastname: lastname
            },
            email: email,
            password: password
        };

        setuserdata(newUser);
        console.log(newUser);

        setemail('');
        setfirstname('');
        setlastname('');
        setpassword('');
    }

    return (
        <div className="p-7 h-screen flex flex-col justify-between">         
            <div>
                <img className="w-16 mb-5" src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" />

                <form onSubmit={submithandler} className="my-10 text-sm">

                    <h3 className="text-base font-medium mb-2">Enter Your Name</h3>
                    <div className="flex gap-2">
                        <input 
                            required 
                            className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-base w-full"
                            type="text" 
                            placeholder="First Name" 
                            value={firstname}
                            onChange={(e) => setfirstname(e.target.value)}
                        />
                        <input 
                            required 
                            className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-base w-full"
                            type="text" 
                            placeholder="Last Name" 
                            value={lastname}
                            onChange={(e) => setlastname(e.target.value)}
                        /> 
                    </div>

                    <h3 className="text-base font-medium mb-2">Enter your email</h3>
                    <input 
                        required 
                        className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-base w-full"
                        type="email" 
                        placeholder="abc@gmail.com" 
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                    />

                    <h3 className="text-lg font-medium mb-2">Enter Password</h3>
                    <input 
                        required 
                        className="bg-[#eeeeee] mb-7 rounded border border-gray-300 px-4 py-2 text-base w-full"
                        type="password" 
                        placeholder="password" 
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                    />

                    <button type="submit" className="bg-[#111] text-white font-semibold mb-7 rounded border border-gray-300 px-4 py-2 text-base w-full">
                        Sign up
                    </button>

                    <p className='text-center'>
                        Already have an account? <Link to='/login' className='text-blue-600'>Login</Link>
                    </p>
                </form>
            </div>

            <div>
                <p className="text-[10px] leading-tight">
                    By proceeding, you consent to get calls, WhatsApp or SMS messages, including by automated means, from Uber and its affiliates to the number provided. 
                </p>
            </div>
        </div>
    );
};

export default Usersignup; 