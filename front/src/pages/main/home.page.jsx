import "./home.page.css";
import beerLogo from "../../res/beer.png";

function HomePage() {
  return (
    <div className="parent_div">
      <h1 className="title">
        Zet <span className="blue">F</span>
        <span className="red">R</span>
      </h1>
      <div className="logo_div">
        <img className="beer_logo" src={beerLogo} alt="beer" />
      </div>
    </div>
  );
}

export default HomePage;
