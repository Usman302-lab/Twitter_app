import "../css/Tweet.css";
import { humanReadableDate } from "../helpers/helper";
const Tweet = ({ content, likesCount, createdAt }) => {
  return (
    <div className="tweet-wrapper">
      <div className="tweet-content">{content}</div>
      <div className="like-createdAt-wrapper">
         <div className="likes">{likesCount} Count</div>
        <div className="created-at">Tweeted At {humanReadableDate(createdAt)}</div>
      </div>
     
    </div>
  );
};

export default Tweet;
