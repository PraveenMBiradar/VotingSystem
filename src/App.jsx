import './App.css';
import { useState } from 'react';

function App() {
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c3, setC3] = useState(0);
  const [leader, setLeader] = useState(""); // Leader message

  // Vote handlers
  const handleC1 = () => setC1(c1 + 1);
  const handleC2 = () => setC2(c2 + 1);
  const handleC3 = () => setC3(c3 + 1);

  // Check leader on button click
  const checkLeader = () => {
    let message = "";

    if (c1 > c2 && c1 > c3) {
      message = `Candidate 1 is leading with ${c1} votes`;
    } else if (c2 > c1 && c2 > c3) {
      message = `Candidate 2 is leading with ${c2} votes`;
    } else if (c3 > c1 && c3 > c2) {
      message = `Candidate 3 is leading with ${c3} votes`;
    } else if (c1 === c2 && c1 > c3) {
      message = `Candidate 1 and Candidate 2 are tied with ${c1} votes`;
    } else if (c1 === c3 && c1 > c2) {
      message = `Candidate 1 and Candidate 3 are tied with ${c1} votes`;
    } else if (c2 === c3 && c2 > c1) {
      message = `Candidate 2 and Candidate 3 are tied with ${c2} votes`;
    } else if (c1 === c2 && c2 === c3) {
      message = `All candidates are tied with ${c1} votes`;
    } else {
      message = "No leader yet";
    }

    setLeader(message);

    // Remove leader message after 5 seconds
    setTimeout(() => setLeader(""), 5000);
  };

  return (
    <div className="app">
      <h3>Voting App!</h3>

      <div className="app-container">
        <div className="box">
          <button onClick={handleC1}>Vote for Candidate 1</button>
          <p>{c1}</p>
        </div>
        <div className="box">
          <button onClick={handleC2}>Vote for Candidate 2</button>
          <p>{c2}</p>
        </div>
        <div className="box">
          <button onClick={handleC3}>Vote for Candidate 3</button>
          <p>{c3}</p>
        </div>
      </div>

      <button className="check-leader-btn" onClick={checkLeader}>
        Check Leader
      </button>

      {/* Leader message */}
      {leader && (
        <div className="leader">
          <h4>{leader}</h4>
        </div>
      )}
    </div>
  );
}

export default App;
