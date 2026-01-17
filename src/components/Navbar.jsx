"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(document.cookie.includes("auth=true"));
    }, []);

    const handleLogout = () => {
        document.cookie = "auth=; Max-Age=0; path=/";
        setIsLoggedIn(false);
        window.location.href = "/";
    };

    const navLinkClass = (path) =>
        pathname === path
            ? "text-primary font-semibold"
            : "hover:text-primary";

    return (
        <div className="navbar bg-base-100 shadow-md px-10">

            {/* LEFT: Logo */}
            <div className="navbar-start px-6">
                <Link href="/" className="flex items-center gap-2">
                    <img src="/leaves-logo.png" alt="EcoMart Logo" className="w-8 h-8 object-contain mb-6"/>
                <h2 className='text-3xl font-bold -ms-16 text-green-500'>EcoMart</h2>
                </Link>
            </div>

            {/* CENTER: Nav Links */}
            <div className="navbar-center">
                <ul className="menu menu-horizontal gap-8 text-base font-medium">
                    <li>
                        <Link href="/" className={navLinkClass("/")}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/items" className={navLinkClass("/items")}>
                            Items
                        </Link>
                    </li>
                </ul>
            </div>

            {/* RIGHT: Login / Logout */}
            <div className="navbar-end">
                {!isLoggedIn ? (
                    <Link href="/login" className="btn btn-primary btn-sm">
                        Login
                    </Link>
                ) : (
                    <button
                        onClick={handleLogout}
                        className="btn btn-outline btn-error btn-sm"
                    >
                        Logout
                    </button>
                )}
            </div>

        </div>
    );
}
