import "../css/Tweet.css";
import { humanReadableDate } from "../helpers/helper";
import { useState } from "react";
const Tweet = ({ tweetId,content, likesCount, createdAt, onEditTweet }) => {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <div className="tweet-wrapper">
      <div className="tweet-content">
        {isEditing ? (
          <input
            type="text"
            className="edit-tweet-input"
            value={content}
            onChange={(e)=>{
                onEditTweet(tweetId, e.target.value);
            }}
          />
        ) : (
          content
        )}
      </div>
      <div className="tweet-actions">
        <button
          className="edit-button"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>
      <div className="like-createdAt-wrapper">
        <div className="likes">{likesCount} Count</div>
        <div className="created-at">
          Tweeted At {humanReadableDate(createdAt)}
        </div>
      </div>
    </div>
  );
};

export default Tweet;
