import { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { loading, user } = use(AuthContext);
  const location = useLocation();

  if (loading) {
    return <h1>Loading</h1>;
  }

  if (user) {
    return children;
  }

  return (
    <Navigate state={location?.pathname} to="/register">
      {children}
    </Navigate>
  );
};

export default PrivateRoute;