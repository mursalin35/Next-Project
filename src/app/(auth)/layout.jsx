import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen gap-4">
      <div className="flex-2">{children}</div>
      <div className="flex-1">
        <h2 className="text-5xl font-bold bg-sky-600 p-5 flex min-h-screen justify-center items-center">
          Welcome to Authentification
        </h2>
      </div>
    </div>
  );
};

export default AuthLayout;
