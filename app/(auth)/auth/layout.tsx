import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex justify-center items-center min-h-screen flex-col bg-zinc-900">
      {children}
    </main>
  );
};

export default AuthLayout;
