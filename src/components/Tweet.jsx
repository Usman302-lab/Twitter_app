import "../css/Tweet.css";
const Tweet = ({ content, likesCount }) => {
  return (
    <div className="tweet-wrapper">
      <div className="tweet-content">{content}</div>
      <div className="likes">{likesCount} Count</div>
    </div>
  );
};

export default Tweet;
