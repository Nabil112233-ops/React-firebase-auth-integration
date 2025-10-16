import React, { use } from 'react';
import { AuthContext } from '../../Context/AuthContex/AuthContext';

const Home = () => {
    const authInfo = use(AuthContext)
    console.log(authInfo)
    return (
        <div>
            home
        </div>
    );
};

export default Home;