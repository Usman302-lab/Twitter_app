import { useState } from "react";
const AddTweet = ({ onAddTweet }) => {
  const [text, setText] = useState("");
  return (
    <>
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
    </>
  );
};

export default AddTweet;
