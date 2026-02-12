const Hero = () => {
  return (
    <main>
      <div className="container">
        <h1 className="text-ceenter hero-text">SHIBUYA</h1>
        <p className="text-[clamp(1rem,0.746rem+1.129vw,1.875rem)] pb-5 text-center">Shibuya Station is the pixel art collection, inspired by Japanese and anime culture.  Inscribed on Bitcoin FOREVER.</p>
        <img src="https://shibuya-bay.vercel.app/hero-img.png" className="max-w-[100%]" alt="img" />
        <div className="flex justify-center md:justify-between py-9">
          <p className="text-3xl font-bold hidden md:block">渋谷駅</p>
          <p className="text-3xl font-bold">のドット絵コレクション</p>
        </div>
      </div>
    </main>
  )
}

export default Hero
