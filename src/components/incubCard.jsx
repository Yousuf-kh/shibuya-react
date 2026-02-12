const IncubCard = ({ kitay, title, text, img }) => {
  return (
    <div className="flex items-center gap-4 borde border-2 border-[#251607] p-5">
      <div>
        <h1 className="text-2xl uppercase">{title}</h1>
        <p>{kitay}</p>
        <p className="uppercase">{text}</p>
      </div>

      <img src={img} alt="img" />
    </div>
  );
};

export default IncubCard;
