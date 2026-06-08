import  { use } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    const {loading, user} = use(AuthContext);

    
            if(loading){
                return <h1>Loading</h1>
            }

            if(user){
                return children;
            }

            
    return (
        <Navigate to='/register'>
            {children}
        </Navigate>
    );
};

export default PrivateRoute;