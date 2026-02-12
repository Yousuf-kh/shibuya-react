const Meet = () => {
  return (
    <div className="py-9">
      <div className="container flex flex-col-reverse md:flex-row items-center justify-between gap-9">
        <div className="w-full md:w-[40%]">
            <img className="fil" src="https://shibuya-bay.vercel.app/meet-1.png" alt="img" />
            <p className="text-[clamp(0.9375rem,0.756rem+0.8065vw,1.5625rem)] leading-[clamp(0.9375rem,0.756rem+0.8065vw,1.5625rem)] pt-4">Haru is a big anime fan. He works in an office during the day, but spends all his free time watching anime, reading manga, and some time hanging out with his friends! Want to be a Haru’s friend?</p>
        </div>

        <div className="w-full md:w-[60%]">
            <h1 className="text-[clamp(4rem,0.9879rem+13.3871vw,14.375rem)] text-center uppercase">meet haru</h1>
            <p className="text-[clamp(0.9375rem,0.756rem+0.8065vw,1.5625rem)] text-center md:text-end">Haru is one of the main characters of our brand, being the first concept of the collection we created in May 2023.</p>
            <img src="https://shibuya-bay.vercel.app/meet-2.png" className="w-[100%] py-4" alt="img" />
            <img src="https://shibuya-bay.vercel.app/meet-china.svg" className="w-[95%] mx-auto" alt="img" />
        </div>
      </div>
    </div>
  )
}

export default Meet
