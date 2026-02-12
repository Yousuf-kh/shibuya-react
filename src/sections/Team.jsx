
const Team = () => {
  return (
    <div className="container">
      <div className="team">
        <div>
            <h1>Core team:</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="card1"></div>
                <div className="card2"></div>
                <div className="card3"></div>
                <div className="card4"></div>
            </div>
        </div>
        <div>
            <img className="hidden md:block" src="https://shibuya-bay.vercel.app/team-icon.svg" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Team
