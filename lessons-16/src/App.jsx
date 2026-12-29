import { useState } from "react";
import SmileList from "./components/SmileList";
import Results from "./components/Results";
import "./App.css";

function App() {
  const [votes, setVotes] = useState([0, 0, 0, 0, 0]);
  const [winner, setWinner] = useState(null);
  const [isResultsVisible, setIsResultsVisible] = useState(false);

  function smileVotes(index) {
    const newVotes = [...votes];

    newVotes[index] = newVotes[index] + 1;

    setVotes(newVotes);
  }

  function showResults() {
    const totalVotes = votes.reduce((sum, vote) => sum + vote, 0);

    if (totalVotes === 0) {
      setWinner(null);
      setIsResultsVisible(true);
      return;
    }

    const maxVotes = Math.max(...votes);
    const winners = votes
      .map((vote, index) => (vote === maxVotes ? index : -1))
      .filter((index) => index !== -1);
    setWinner(winners);
    setIsResultsVisible(true);
  }

  return (
    <div className="app">
      <h1>Голосування за кращий смайл</h1>

      <SmileList votes={votes} onVote={smileVotes} />

      <button className="vote-button" onClick={showResults}>
        Показати результати
      </button>

      {isResultsVisible && (
        <>
          <Results winner={winner} votes={votes} />

          <button
            className="vote-button"
            onClick={() => setIsResultsVisible(false)}
          >
            Приховати результати
          </button>
        </>
      )}
    </div>
  );
}

export default App;
