import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance = axios.create({
  baseURL: "http://localhost:5000",
});
const useAxiosSecure = () => {
  const { user, logOut} = useAuth();
  const navigate = useNavigate()
  // set token in the header for all the api call using axiosSecure hook
  useEffect(()=> {
    const requestInterceptor = instance.interceptors.request.use((config) => {
    if (user?.accessToken) {
      config.headers.authorization = `Bearer    ${user.accessToken}`;
    }

    // response interceptor
    instance.interceptors.response.use(res => {
        return res;
    }, err => {
        const status = err.status;
        if(status === 401 || status === 403){
            logOut()
            .then(() => {
                // navigate user to the login or register page
                navigate('/register')
            })
        }
    })

    return config;
  });

  return() => {
    instance.interceptors.request.eject(requestInterceptor)
  }

  },[user,logOut,navigate])

  return instance;
};

export default useAxiosSecure;
