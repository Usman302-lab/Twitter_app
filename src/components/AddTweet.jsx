import { useState } from "react";
import "../css/AddTweet.css";
const AddTweet = ({ onAddTweet }) => {
  const [text, setText] = useState("");
  return (
    <div className="add-tweet-wrapper">
      <input
        type="text"
        placeholder="What's happening?"
        className="add-tweet-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="add-tweet-button"
        onClick={() => {
          onAddTweet(text);
          setText("");
        }}
      >
        Tweet
      </button>
    </div>
  );
};

export default AddTweet;
