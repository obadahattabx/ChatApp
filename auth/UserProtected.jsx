const { useRouter, useSegments } = require("expo-router");
const { useAuth } = require("../contexts/authContext");
const { useEffect } = require("react");

const UserProtected = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { user } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  useEffect(() => {
    if (typeof isAuthenticated === "undefined") return;
    if (!isAuthenticated || !user) {
      router.push("/signin");
    }
    const inApp = segments[0] === "(app)";
    if (isAuthenticated && !inApp) {
      router.push("/home");
    }
  }, [isAuthenticated, user]);
  return children;
};
export default UserProtected;
