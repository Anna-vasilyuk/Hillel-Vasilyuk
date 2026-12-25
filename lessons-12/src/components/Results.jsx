import { Component } from "react";

class Results extends Component {
  componentWillUnmount() {
    console.log("Компонент Results видалено");
  }

  render() {
    const winner = this.props.winner;
    const votes = this.props.votes;

    const smiles = ["😀", "💅", "😍", "🤔", "😎"];

    if (winner === null) {
      return (
        <div className="results">
          <h2>Результати голосування</h2>
          <p>Поки що ніхто не проголосував.</p>
        </div>
      );
    }

    return (
      <div className="results">
        <h2>Результати голосування</h2>

        {winner.length > 1 ? (
          <p>
            Нічия! Переможці: {winner.map((index) => smiles[index]).join(" ")}
          </p>
        ) : (
          <p>Переможець: {smiles[winner[0]]}</p>
        )}

        <p>Кількість голосів: {votes[winner[0]]}</p>
      </div>
    );
  }
}

export default Results;
