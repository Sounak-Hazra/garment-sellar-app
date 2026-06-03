import { Button } from "@/components/ui/button"
import { CgProfile } from "react-icons/cg";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

export function DropdownMenuComponent() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  const { setLoading } = useCart()

  const getUserData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/user/getUserData', {
        method: 'GET',
        cache: 'no-store'
      });

      const data = await res.json();

      if (!data.success) {
        // toast.error(data.message || "Please login to access this page");
        // router.push('/login');
      }
      if (data.success) {
        // console.log("User data fetched successfully", data.user);
        setUserData(data.user);
      }
    } catch (error) {
      toast.error("Please login to access this page");
      // router.push('/login');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const handleLogout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/logout', {
        method: 'GET',
        cache: 'no-store'
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message || "Logout failed");
      }
      if (data.success) {
        toast.success(data.message || "Logout successful");
        router.push('/');
      }
    } catch (error) {
      toast.error("Logout failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserData();
  }, [])


  if (!userData) {
    return (
      <DropdownMenu className="!pointer-events-auto">
        <DropdownMenuTrigger asChild>
          <button
            className="flex items-center justify-center text-[var(--text-main)] hover:text-[var(--text-hover)] transition-colors duration-200 text-lg sm:text-xl md:text-2xl lg:text-3xl p-2 rounded-full hover:bg-[var(--bg-tertiary)] focus:outline-none !focus:ring-0 !focus:ring-offset-0 !shadow-none"
          >
            <CgProfile />
          </button>
        </DropdownMenuTrigger>


        <DropdownMenuContent
          className="w-60 bg-[var(--bg-secondary)] text-[var(--text-main)] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-[var(--border-mid)] overflow-hidden"
        >
          <DropdownMenuLabel className="text-[var(--text-secondary)] px-4 py-2 uppercase text-xs">
            My Account
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="border-[var(--border-mid)]" />

          <DropdownMenuGroup>
            <Link href={"/login"}>
              <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
                Login
              </DropdownMenuItem>
            </Link>

            <Link href={"/login"}>
              <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
                Signup
              </DropdownMenuItem>
            </Link>

            <Link prefetch href={`/about`}>
              <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
                About us
              </DropdownMenuItem>
            </Link>

            <Link prefetch href={`/refundpolicis`}>
              <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
                Cancellation Policies
              </DropdownMenuItem>
            </Link>

            <Link prefetch href={`/franchise`}>
              <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
                Franchise
              </DropdownMenuItem>
            </Link>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

    )
  }

  return (

    <DropdownMenu className="!pointer-events-auto">
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center justify-center text-[var(--text-main)] hover:text-[var(--text-hover)] transition-colors duration-200 text-lg sm:text-xl md:text-2xl lg:text-3xl p-2 rounded-full hover:bg-[var(--bg-tertiary)] focus:outline-none !focus:ring-0 !focus:ring-offset-0 !shadow-none"
        >
          <CgProfile />
          
        </button>
      </DropdownMenuTrigger>


      <DropdownMenuContent
        className="w-60 bg-[var(--bg-secondary)] text-[var(--text-main)] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-[var(--border-mid)] overflow-hidden"
      >
        <DropdownMenuLabel className="text-[var(--text-secondary)] px-4 py-2 uppercase text-xs">
          My Account
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="border-[var(--border-mid)]" />

        <DropdownMenuGroup>
          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/profile`} className="flex items-center gap-2">
              <CgProfile />
              Profile
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/profile/allOrders/${userData?._id}`}>Orders</Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/profile/favourits/${userData?._id}`}>Favourites</Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/about`}>About us</Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/refundpolicis`}>Cancellation Policies</Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md">
            <Link href={`/franchise`}>Franchise</Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="border-[var(--border-mid)]" />

        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-hover)] transition-colors duration-150 rounded-md"
        >
          Log out
        </button>
      </DropdownMenuContent>
    </DropdownMenu>

  )
}
