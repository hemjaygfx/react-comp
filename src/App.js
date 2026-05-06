import "./App.css";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "";

const avatarUrl =
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80";

const App = () => {
  return (
    <div className="app-wrapper">
      <p className="label-tag">Featured Drop</p>

      <div className="product-card">
        <Image />
        <span className="card-badge">New</span>

        <div className="card-body-inner">
          <Name />

          <div className="price-row">
            <Price />
          </div>

          <div className="gold-divider" />

          <Description />

          <div className="card-cta">
            <button className="btn-primary-dark">Add to Cart</button>
            <button className="btn-outline-dark">♡</button>
          </div>
        </div>
      </div>

      <div className="greeting-section">
        <p className="greeting-text">
          Hello,{" "}
          {firstName ? (
            <span>{firstName}</span>
          ) : (
            "there!"
          )}
          {firstName && "!"}
        </p>

        {firstName && (
          <img
            src={avatarUrl}
            alt={`${firstName}'s avatar`}
            className="greeting-avatar"
          />
        )}
      </div>
    </div>
  );
};

export default App;