import { Navigate } from "react-router-dom";
import React from "react";

type Props = {
  children: React.ReactNode;
  role?: string;
};

export default function ProtectedRoute({ children, role }: Props) {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (role && user) {
    const parsedUser = JSON.parse(user);
    if (parsedUser.role !== role) {
      return <Navigate to="/dashboard" />;
    }
  }

  return <>{children}</>;
}
