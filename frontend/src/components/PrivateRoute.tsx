import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useUserStore } from "../hooks";

/** Redirects to /signin if the user is not authenticated. */
export default function PrivateRoute({ children }: { children: ReactNode }) {
  const { currentUser } = useUserStore();
  if (!currentUser) return <Navigate to={{ pathname: "/signin" }} />;
  return <>{children}</>;
}
