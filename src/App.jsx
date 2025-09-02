import React from "react";
import Card from "./Card";

function App() {
  return (
    <Card
      title="Basic Plan"
      price="$9.99 /month"
      features={["1 GB Storage", "Basic Support", "All Core Features"]}
      onButtonClick={() => alert("Trial started!")}
      buttonText="Start Trial"
    />
  );
}

export default App;