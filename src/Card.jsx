import React from "react";
import "./Card.css";

const Card = ({ title, price, features, onButtonClick, buttonText }) => (
  <div className="pricing">
    <h2 className="title">{title}</h2>
    <p className="price">{price}</p>
    <ul className="features">
      {features.map((feature, idx) => (
        <li key={idx}>{feature}</li>
      ))}
    </ul>
    <button className="btn" onClick={onButtonClick}>
      {buttonText || "Start Trial"}
    </button>
  </div>
);

export default Card;