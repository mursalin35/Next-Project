import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div>
      <header className=" p-5 border-b-2 border-amber-500 flex justify-between items-center flex-wrap">
        <Link href="/" className="text-lg font-semibold">Dev-story</Link>
        <nav className="space-x-10">
          {/* <a href="/about">About</a> */}
          <Link href="/about">About</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/about/contact">contact</Link>
          <Link href="/about/teams">teams</Link>
          <Link href="/login">login</Link>
          <Link href="/register">register</Link>
          <Link href="/tutorials">tutorials</Link>
        </nav>
      </header>
    </div>
  );
};

export default Header;
