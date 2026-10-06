import { useLocation } from 'react-router-dom';

export const useCity = () => {
  const { pathname } = useLocation();
  const currentPath = pathname.toLowerCase();
  
  if (currentPath.includes("kolkata")) return "kolkata";
  if (currentPath.includes("panchkula")) return "panchkula";
  return "delhi";
};
