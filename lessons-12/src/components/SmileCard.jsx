import { Component } from "react";

class SmileCard extends Component {
  render() {
    return (
      <div
        className="smile-card"
        onClick={() => this.props.onVote(this.props.index)}
      >
        <h2>{this.props.smile}</h2>
        <p>Кількість голосів: {this.props.votes}</p>
      </div>
    );
  }
}

export default SmileCard;
