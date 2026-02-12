import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const navs = [
    {
      name: "home",
      path: "/",
    },
    {
      name: "shibuya capital",
      path: "/capital",
    },
    {
      name: "incubator",
      path: "/incubator",
    },
  ];

  return (
    <div className="md:pt-[150px] py-4">
      <div className="flex flex-col md:flex-row gap-9 items-center container">
        <div className="w-[50%]">
          <img src="/meet-china.svg" className="w-full mb-5" alt="" />
          <div className="flex flex-col md:flex-row gap-5 items-center justify-between items-center">
            {navs.map((c, i) => (
              <Link
                key={i}
                className="text-xl font-bold uppercase"
                to={c.path}
              >
                {c.name}
              </Link>
            ))}
            <div className="flex gap-5 items-center">
              <img
                className="p-1 bg-[#251607]"
                src="https://shibuya-bay.vercel.app/icon-discord.png"
                alt="img"
              />
              <img
                className="p-1 bg-[#251607]"
                src="https://shibuya-bay.vercel.app/icon-twitter.png"
                alt="img"
              />
            </div>
          </div>
        </div>

        <img className="border border-4 border-black w-[50%]" src="https://shibuya-bay.vercel.app/footer-img-1.png" alt="img" />
      </div>

      <h1 className="text-center text-[clamp(6.25rem,3.5282rem+12.0968vw,15.625rem)] leading-[clamp(6.25rem,3.5282rem+12.0968vw,14.625rem)]">SHIBUYA <span className="hidden md:inline-block">STANTION</span></h1>
    </div>
  );
};

export default Footer;
