import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {

    const [isOpen,setIsOpen] = useState(false)        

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
    <>
      <header className="bg-[#251607] md:bg-transparent py-[clamp(0.9375rem,0.4839rem+2.0161vw,2.5rem)]">
        <div className="container">
          <div className="hidden md:flex items-center justify-between items-center">
            {navs.map((c, i) => (
              <Link
                key={i}
                className="text-[clamp(1.5rem,1.2097rem+1.2903vw,2.5rem)] font-bold uppercase"
                to={c.path}
              >
                {c.name}
              </Link>
            ))}
            <div className="flex gap-5 items-center">
              <img
                className="p-3 bg-[#251607]"
                src="https://shibuya-bay.vercel.app/icon-discord.png"
                alt="img"
              />
              <img
                className="p-3 bg-[#251607]"
                src="https://shibuya-bay.vercel.app/icon-twitter.png"
                alt="img"
              />
            </div>
          </div>

          <div onClick={()=> setIsOpen(true)} className="flex justify-end">
            <img
              src="https://shibuya-bay.vercel.app/burger-icon.svg"
              alt="img"
            />
          </div>
        </div>
      </header>

      <div className={`w-full menu h-[100dvh] bg-[#251607] fixed top-0 z-20 ${isOpen ? 'transform-[translateX(0)]': 'transform-[translateX(100%)]'} `}>
        <div className="flex flex-col gap-5 items-center justify-center h-[100dvh] relative">
          <div onClick={()=> setIsOpen(false)} className="flex justify-end absolute top-[20px] right-[20px]">
            <img
              src="https://shibuya-bay.vercel.app/burger-icon.svg"
              alt="img"
            />
          </div>
          {navs.map((c, i) => (
            <Link
              key={i}
              className="text-[clamp(1.5rem,1.2097rem+1.2903vw,2.5rem)] text-[#fff0e1] font-bold uppercase"
              to={c.path}
            >
              {c.name}
            </Link>
          ))}
          <div className="flex gap-5 items-center">
            <img
              className="p-3 bg-[#251607]"
              src="https://shibuya-bay.vercel.app/icon-discord.png"
              alt="img"
            />
            <img
              className="p-3 bg-[#251607]"
              src="https://shibuya-bay.vercel.app/icon-twitter.png"
              alt="img"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
