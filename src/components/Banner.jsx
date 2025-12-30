"use client";

import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();

  const handleBtn = () => {
    const password = prompt("Enter your password");
    if (password == "1234") {
      //   console.log(router);
      router.push("/dashboard");
    }
  };

  return (
    <div className="text-center p-10 space-y-5 mt-6 bg-linear-60 to-sky-200 from-sky-300 rounded-md">
      <h1 className="text-4xl front">Wecome to dev storey banner</h1>
      <button
        onClick={handleBtn}
        className="px-4 py-2 cursor-pointer  hover:bg-amber-200 duration-200 bg-green-400 rounded-md"
      >
        Sheary story
      </button>
    </div>
  );
};

export default Banner;
