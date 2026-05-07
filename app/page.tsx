import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <header className="flex justify-around p-[10px_20px]">
        <Link href={"/"}>Home</Link>
        <nav className="flex gap-3">
          <Link
            className="rounded-md"
            href={"/about"}
          >
            About
          </Link>
          <Link
            className="rounded-md"
            href={"/contact"}
          >
            Contact
          </Link>
        </nav>
      </header>
    </div>
  );
};

export default page;
