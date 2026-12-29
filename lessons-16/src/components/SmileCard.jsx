function SmileCard({onVote,index,smile,votes}){
  return (
      <div
        className="smile-card"
        onClick={() => onVote(index)}
      >
        <h2>{smile}</h2>
        <p>Кількість голосів: {votes}</p>
      </div>
    );
  }


export default SmileCard;
