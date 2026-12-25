import { Component } from "react";
import SmileList from "./components/SmileList";
import Results from "./components/Results";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      votes: [0, 0, 0, 0, 0],
      winner: null,
      isResultsVisible: false,
    };
  }

  componentDidMount() {
    document.title = "Голосування за кращий смайл";
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.votes !== this.state.votes) {
      console.log("Кількість голосів оновилася:", this.state.votes);
    }
  }

  smileVotes(index) {
    const newVotes = [...this.state.votes];

    newVotes[index] = newVotes[index] + 1;

    this.setState({
      votes: newVotes,
    });
  }

  showResults() {
    const totalVotes = this.state.votes.reduce((sum, vote) => sum + vote, 0);

    if (totalVotes === 0) {
      this.setState({
        winner: null,
        isResultsVisible: true,
      });
      return;
    }

    const maxVotes = Math.max(...this.state.votes);
    const winners = this.state.votes
      .map((vote, index) => (vote === maxVotes ? index : -1))
      .filter((index) => index !== -1);
    this.setState({
      winner: winners,
      isResultsVisible: true,
    });
  }

  render() {
    return (
      <div className="app">
        <h1>Голосування за кращий смайл</h1>

        <SmileList
          votes={this.state.votes}
          onVote={this.smileVotes.bind(this)}
        />

        <button className="vote-button" onClick={this.showResults.bind(this)}>
          Показати результати
        </button>

        {this.state.isResultsVisible && (
          <>
            <Results winner={this.state.winner} votes={this.state.votes} />

            <button
              className="vote-button"
              onClick={() => this.setState({ isResultsVisible: false })}
            >
              Приховати результати
            </button>
          </>
        )}
      </div>
    );
  }
}

export default App;
