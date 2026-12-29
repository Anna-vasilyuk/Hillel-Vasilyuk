import SmileCard from "./SmileCard";
function SmileList ({votes, onVote}) {
    return (
      <div className="smile-list">
        <SmileCard
          smile="😀"
          votes={votes[0]}
          onVote={onVote}
          index={0}
        />

        <SmileCard
          smile="💅"
          votes={votes[1]}
          onVote={onVote}
          index={1}
        />

        <SmileCard
          smile="😍"
          votes={votes[2]}
          onVote={onVote}
          index={2}
        />

        <SmileCard
          smile="🤔"
          votes={votes[3]}
          onVote={onVote}
          index={3}
        />

        <SmileCard
          smile="😎"
          votes={votes[4]}
          onVote={onVote}
          index={4}
        />
      </div>
    );
  }

export default SmileList;
