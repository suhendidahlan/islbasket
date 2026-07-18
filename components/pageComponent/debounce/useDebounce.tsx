import { useRef } from "react";

export const useDebounce = () => {
  const debonceTimeout = useRef<NodeJS.Timeout | null>(null);
  const debounce = (func: Function, delay: number) => {
    return () => {
      if (debonceTimeout.current) clearTimeout(debonceTimeout.current);
      debonceTimeout.current = setTimeout(() => {
        func();
        debonceTimeout.current = null;
      }, delay);
    };
  };
  return { debounce };
};

export default useDebounce;
