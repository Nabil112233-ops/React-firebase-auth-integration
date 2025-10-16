import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContex/AuthContext';

const Login = () => {
    const { signInUser } = use(AuthContext);
    const location = useLocation()
    const navigate = useNavigate()
    console.log(location)

    const handleSignIn = (event) => {
        event.preventDefault()
        const email = event.target.email.value;
        const password = event.target.password.value;
        signInUser(email, password)
            .then(result => {
                console.log(result.user)
                event.target.reset()
                navigate(location.state || '/')
            })
            .catch(error => {
                console.log(error)
            })
    }

    return (
        <div className="card bg-base-100 w-full mx-auto m-12 max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-5xl font-bold">Please Login!</h1>
                <form onSubmit={handleSignIn}>
                    <fieldset className="fieldset">
                        {/**Email Fiels */}
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' placeholder="Email" />
                        {/**Password Field */}
                        <label className="label">Password</label>
                        <input type="password" className="input" name='password' placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                </form>
                <p>Already have an account? Please <Link className='text-blue-400 hover:text-blue-900' to='/register'>Register</Link></p>
            </div>
        </div>
    );
};

export default Login;