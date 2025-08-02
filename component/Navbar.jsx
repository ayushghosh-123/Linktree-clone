'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const showNavbar = ["/", "/generate"].includes(pathname);

  return (
    <>
      {showNavbar && (
        <nav className="bg-white flex justify-between fixed w-[80vw] top-10 right-[10vw] rounded-4xl p-2">
          <div className="logo flex gap-20 align-center items-center">
            <Link href="/">
              <Image
                src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
                alt="Logo"
                width={200}
                height={50}
                priority
                className="nav-desktop-logo h-8"
              />
            </Link>
            <ul className="flex gap-6 font-medium">
              <Link href="/"><li className="hover:bg-gray-300 rounded-lg p-1">Products</li></Link>
              <Link href="/"><li className="hover:bg-gray-300 rounded-lg p-1">Templates</li></Link>
              <Link href="/"><li className="hover:bg-gray-300 rounded-lg p-1">Marketplace</li></Link>
              <Link href="/"><li className="hover:bg-gray-300 rounded-lg p-1">Learn</li></Link>
              <Link href="/"><li className="hover:bg-gray-300 rounded-lg p-1">Pricing</li></Link>
            </ul>
          </div>
          <div className="flex gap-2">
            <button className="login bg-gray-300 p-4 font-semibold rounded-xl hover:bg-gray-200">Log in</button>
            <button className="signup bg-black px-4 font-semibold text-white rounded-4xl hover:bg-gray-500">Signup for Free</button>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
