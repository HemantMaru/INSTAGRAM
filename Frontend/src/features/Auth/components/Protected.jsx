import React from "react";
import { useAuth } from "../Hooks/useAuth";
import { Navigate } from "react-router";

const Protected = ({ children }) => {
  const { profileUser, ProtectedLoading } = useAuth();

  if (ProtectedLoading) {
    return (
      <main>
        <h1>Feed Loading...</h1>
      </main>
    );
  }

  if (!profileUser) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default Protected;
