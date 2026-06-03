"use client"
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const excludedRoutes = ["/", "/login", "/signup", "/admin/login","/about"];
  const onlyGuestPrefixes = ['/verifyOtp',"/buy","/productPage","/admin/verifyOtp"];
  const shouldFetchUser = !excludedRoutes.includes(pathname) && !onlyGuestPrefixes.some(path =>
    pathname.startsWith(path)
  );


  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [userData, setUserData] = useState(null);

  // Calculate total price on cart change
  useEffect(() => {
    const price = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotalPrice(price);
  }, [cart]);

  // Fetch user data only when needed
  useEffect(() => {
    const getUserData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/user/getUserData`);

        if (!res.ok) {
          return;
        }
        const data = await res.json();

        if (!data.success) {
          return;
        }
        if (data.success) {
          setUserData(data.user);
        } else {
          console.error("Failed to fetch user data");
        }
      } catch (error) {
        console.error("Error fetching user data", error);
      } finally {
        setLoading(false);
      }
    };

    // if (shouldFetchUser && !userData) getUserData();

    getUserData()
  }, [shouldFetchUser]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        totalPrice,
        setTotalPrice,
        open,
        setOpen,
        loading,
        setLoading,
        userData,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
