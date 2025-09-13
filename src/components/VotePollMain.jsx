import React, { useState, useEffect } from "react";
import img1 from '../assets/dmk.png'
import img2 from '../assets/AIADMK.gif'
import img3 from '../assets/INC.jpg'
import img4 from '../assets/tvk.jpg'
import img5 from '../assets/ntk.jpg'
import img6 from '../assets/Pmk.jpg'
import img7 from '../assets/aap.jpg'

function VotePollMain() {
  const [hasVoted, setHasVoted] = useState(false);
  const [counts, setCounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const parties = [
    {
      name: "DMK",
      flag: img1
    },
    {
      name: "AIADMK",
      flag: img2
    },
    {
      name: "BJP",
      flag: "https://upload.wikimedia.org/wikipedia/commons/5/5b/BJP_Flag.svg",
    },
    {
      name: "INC",
      flag: img3
    },
    {
      name: "TVK",
      flag: img4
    },
    {
      name: "NTK",
      flag: img5
    },
    {
      name: "PMK",
      flag: img6
    },
    {
      name: "AAP",
      flag: img7
    },
  ];

  useEffect(() => {
    fetch("http://localhost:5000/api/votes")
      .then((res) => res.json())
      .then((data) => {
        const updatedCounts = parties.map((party) => {
          const vote = data.find((item) => item.party === party.name);
          return vote ? vote.count : 0;
        });
        setCounts(updatedCounts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching votes:", err);
        setLoading(false);
      });

    if (localStorage.getItem("hasVoted") === "true") {
      setHasVoted(true);
    }
  }, []);

  const handleVote = async (index) => {
    if (hasVoted) return;
    const partyName = parties[index].name;
    try {
      const response = await fetch("http://localhost:5000/api/votes/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ party: partyName }),
      });
      if (!response.ok) {
        throw new Error("Failed to cast vote");
      }
      const updatedVote = await response.json();
      const newCounts = [...counts];
      newCounts[index] = updatedVote.count;
      setCounts(newCounts);
      setHasVoted(true);
      localStorage.setItem("hasVoted", "true");
    } catch (err) {
      console.error("Error casting vote:", err);
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "30px", fontSize: "18px" }}>Loading...</p>;
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "'Segoe UI', sans-serif",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        🏦 VOTING SYSTEM
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "25px",
          justifyItems: "center",
        }}
      >
        {parties.map((party, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#ffffff",
              color: "#000",
              borderRadius: "12px",
              width: "100%",
              maxWidth: "250px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={party.flag}
              alt={`${party.name} flag`}
              style={{
                width: "100%",
                height: "100px",
                objectFit: "contain",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
            <h3>{party.name}</h3>
            <button
              onClick={() => handleVote(index)}
              disabled={hasVoted}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#fff",
                backgroundColor: hasVoted ? "#aaa" : "#28a745",
                border: "none",
                borderRadius: "8px",
                cursor: hasVoted ? "not-allowed" : "pointer",
                width: "100%",
              }}
            >
              {hasVoted ? "Vote Casted" : `Vote`} 
            </button>
          </div>
        ))}
      </div>

      {hasVoted && (
        <p style={{ textAlign: "center", marginTop: "30px", fontSize: "18px" }}>
          ✅ Thank you! You have successfully cast your vote.
        </p>
      )}
    </div>
  );
}

export default VotePollMain;
