import React, { useEffect } from 'react'; // Import React and useEffect if needed
import React1, { useState } from 'react';
import './index.css'
import axios from "axios"
import { useNavigate } from "react-router-dom";


function Login() {

    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage1, setErrorMessage1] = useState('');
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5555/register', { email, password })
            .then(result => {
                setSuccessMessage(result.data.message);
                setErrorMessage('');
            })
            .catch(err => {
                if (err.response && err.response.data && err.response.data.error) {
                    setErrorMessage(err.response.data.error);
                } else {
                    setErrorMessage('Failed to create user');
                }
                setSuccessMessage('');
            });
    }
    const handleSubmit2 = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5555/signin', { email, password })
            .then(result => {
                navigate('/Home')
            })
            .catch(err => {
              setErrorMessage1("invalid credentials")
            });
    }



    useEffect(() => {
        const container = document.getElementById('container');
        const registerBtn = document.getElementById('register');
        const loginBtn = document.getElementById('login');

        registerBtn.addEventListener('click', () => {
            container.classList.add("active");
        });

        loginBtn.addEventListener('click', () => {
            container.classList.remove("active");
        });

        // Cleanup function to remove event listeners if needed
        return () => {
            registerBtn.removeEventListener('click', () => {
                container.classList.add("active");
            });
            loginBtn.removeEventListener('click', () => {
                container.classList.remove("active");
            });
        };
    }, []); // Empty dependency array ensures useEffect runs only once after initial render
    

    return (
        <>
        <div className="body">
            <div className="container" id="container">
                <div className="form-container sign-up">
                    <form onSubmit={handleSubmit}>
                        
                        <div className="social-icons">
                            <a href="#" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-github"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
                        </div>
                        
                        
                        <input type="email" 
                        placeholder="Email"
                        onChange={(e)=>setEmail(e.target.value)}></input>
                        <input type="password" placeholder="Password"
                        onChange={(e)=>setPassword(e.target.value)}></input>
                        <button>Sign Up</button>
                        {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
                        {errorMessage === 'Error checking domain' && <p style={{ color: 'red' }}>Please use a valid email address</p>}
                        {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                    </form>
                </div>
                <div className="form-container sign-in">
                    <form onSubmit={handleSubmit2}>
                        <h1>Sign In</h1>
                        <div className="social-icons">
                            <a href="#" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-github"></i></a>
                            <a href="#" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
                        </div>
                       
                        <input type="email" placeholder="Email"
                        onChange={(e)=>setEmail(e.target.value)}></input>
                        <input type="password" placeholder="Password"
                        onChange={(e)=>setPassword(e.target.value)}></input>
                        <a href="#">Forget Your Password?</a>
                        {errorMessage1 && <p style={{ color: 'red' }}>{errorMessage1}</p>}
                        
                        <button>Sign In</button>

                    </form>
                </div>
                <div className="toggle-container">
                    <div className="toggle">
                        <div className="toggle-panel toggle-left">
                            <h1>Welcome Back!</h1>
                            <p>Enter your personal details to use all of site features</p>
                            <button id="login">Sign In</button>
                        </div>
                        <div className="toggle-panel toggle-right">
                            <h1>Hello, Friend!</h1>
                            <p>Register with your personal details to use all of site features</p>
                            <button id="register">Sign Up</button>
                        </div>
                    </div>
                </div>
            </div>
            <script src="script.js"></script>
        </div>
        </>
    );
}

export default Login;
