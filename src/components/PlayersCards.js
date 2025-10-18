import React from "react";
import { Card } from "react-bootstrap";

const PlayersCards= ({ name, team, nationality, jerseyNumber, age, image }) => {
  const cardStyle = {
    width: "18rem",
    margin: "20px",
    textAlign: "center",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    transition: "transform 0.3s, box-shadow 0.3s",
    background: "linear-gradient(135deg, #1e3c72, #2a5298, #6dd5ed)",
    color: "white",
    cursor: "pointer",
  };

  const imgStyle = {
    height: "250px",
    objectFit: "cover",
    transition: "transform 0.3s",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.5)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Card.Img variant="top" src={image} alt={name} style={imgStyle} />
      <Card.Body>
        <Card.Title style={{ fontWeight: "bold", fontSize: "1.4rem" }}>
          {name}
        </Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

PlayersCards.defaultProps = {
  name: "Unknown Player",
  team: "No Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/150",
};

export default PlayersCards;
