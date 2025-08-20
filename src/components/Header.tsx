import Link from "next/link";
import React from "react";

type NavLink = {
  name: string;
  href: string;
};

const Header: React.FC = () => {

  const links: NavLink[] = [
    { name: "Movies (SSR)", href: "/movies-ssr" },
    { name: "Movies (CSR)", href: "/movies-csr" },
    { name: "User (SSG)", href: "/user-ssg" },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="text-xl font-bold text-gray-800">NextJS Renders</div>

        <nav className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-600 hover:text-gray-900"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
