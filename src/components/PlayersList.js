import React from "react";
import PlayersCards from "./PlayersCards"
import players from "../players"; 

const PlayersList = () => {
  const listStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  };

  return (
    <div style={listStyle}>
      {players.map((player, index) => (
        <PlayersCards key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
