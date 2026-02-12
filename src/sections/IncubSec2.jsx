import IncubCard from "../components/incubCard";

const IncubSec2 = () => {
  return (
    <div className="py-9">
      <div className="container flex items-center gap-5">
        <img
          src="https://shibuya-bay.vercel.app/incubator-main.png"
          alt="img"
          className="w-[45%]"
        />

        <div className="flex flex-col gap-7">
          <IncubCard
            title={"Fundraising"}
            img={"https://shibuya-bay.vercel.app/incubator-1.png"}
            kitay={"募金活動"}
            text={
              "Shibuya Station has its own private club for VC and angel investors with over 300 members and access to best-class strategic investors."
            }
          />

          <IncubCard
            title={"Fundraising"}
            img={"https://shibuya-bay.vercel.app/incubator-1.png"}
            kitay={"募金活動"}
            text={
              "Shibuya Station has its own private club for VC and angel investors with over 300 members and access to best-class strategic investors."
            }
          />

          <IncubCard
            title={"Fundraising"}
            img={"https://shibuya-bay.vercel.app/incubator-1.png"}
            kitay={"募金活動"}
            text={
              "Shibuya Station has its own private club for VC and angel investors with over 300 members and access to best-class strategic investors."
            }
          />

          <IncubCard
            title={"Fundraising"}
            img={"https://shibuya-bay.vercel.app/incubator-1.png"}
            kitay={"募金活動"}
            text={
              "Shibuya Station has its own private club for VC and angel investors with over 300 members and access to best-class strategic investors."
            }
          />
        </div>
      </div>
    </div>
  );
};

export default IncubSec2;
