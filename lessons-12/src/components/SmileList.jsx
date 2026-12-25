import { Component } from "react";
import SmileCard from "./SmileCard";

class SmileList extends Component {
  render() {
    return (
      <div className="smile-list">
        <SmileCard
          smile="😀"
          votes={this.props.votes[0]}
          onVote={this.props.onVote}
          index={0}
        />

        <SmileCard
          smile="💅"
          votes={this.props.votes[1]}
          onVote={this.props.onVote}
          index={1}
        />

        <SmileCard
          smile="😍"
          votes={this.props.votes[2]}
          onVote={this.props.onVote}
          index={2}
        />

        <SmileCard
          smile="🤔"
          votes={this.props.votes[3]}
          onVote={this.props.onVote}
          index={3}
        />

        <SmileCard
          smile="😎"
          votes={this.props.votes[4]}
          onVote={this.props.onVote}
          index={4}
        />
      </div>
    );
  }
}
export default SmileList;
