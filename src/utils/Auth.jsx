export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return !!token;
};

export const getLastRole = () => {
  return localStorage.getItem("lastActiveRole") || "CANDIDATE";
};