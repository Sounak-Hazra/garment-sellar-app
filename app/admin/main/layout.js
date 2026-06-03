"use client";


import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminRootLayout({ children }) {

    const navItems = [
        { name: "Dashboard", path: "dashboard" },
        { name: "Products", path: "products" },
        { name: "Pending Orders", path: "pendingorders" },
        { name: "Packged Orders", path: "packgedorders" },
        { name: "Shipped Orders", path: "shiptedorders" },
        { name: "Dispatched Orders", path: "dispatchedorders" },
        { name: "Delivered Orders", path: "deliveredorders" },
        { name: "Failed Orders", path: "failedorders"},
        { name: "Add product", path: "addproduct" },
        { name: "Add subcategory", path: "addsubcategory" },
        { name: "Add Bannar", path: "addbannar" },
        { name: "Return requested", path: "returnRequested" },
        { name: "Refunded Orders", path: "refunded" },
    ];

    const router = useRouter();
    const pathname = usePathname();


    return (
        <main>
            <div className="min-h-screen flex bg-gray-100">

                {/* Sidebar */}
                <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">
                    <Link href={"/admin/main"} className="p-6 text-2xl font-bold text-orange-500">Admin</Link>
                    <nav className="flex flex-col space-y-2 mt-6">
                        {navItems.map((item) => (
                            <Link 
                                key={item.path}
                                href={`/admin/main/${item.path}`}
                                className={`text-left px-6 py-3 font-medium transition-all ${pathname.includes(item.path)
                                        ? "bg-orange-100 text-orange-600"
                                        : "hover:bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </aside>

                {children}

            </div>
        </main>
    );
}
