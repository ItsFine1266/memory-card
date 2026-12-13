import { useState } from "react";

import "../styles/Title.css"
import "../styles/Main.css"
import "../styles/Cards.css"

import Title from "./Title";
import CardContainer from "./CardContainer";

export default function App() {
  let [currentCount, setCurrentCount] = useState(0);
  let [highestCount, setHighestCount] = useState(0);

  return (
    <>
      <Title currentCount={currentCount} highestCount={highestCount}></Title>
      <CardContainer 
        currentCount={currentCount} highestCount={highestCount} 
        onCurrentCountChange={setCurrentCount} onHighestCountChange={setHighestCount}
      ></CardContainer>
    </>
  )
}