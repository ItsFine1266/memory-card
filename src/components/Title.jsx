export default function Title({ currentCount, highestCount }) {
  return (
    <div className="header">
      <div className="info">
        <h1 className="main-title">Pokemon Memory Game</h1>
        <p className="instructions">Click on an image to gain points, but don't click on it twice!</p>
      </div>
      <div className="points">
        <h3 className="running-points">Current: {currentCount}</h3>
        <h3 className="highest-points">Highest: {highestCount}</h3>
      </div>
    </div>
  )
}