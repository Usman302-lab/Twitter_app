import TweetList from "./TweetList.jsx";
import AddTweet from "./AddTweet.jsx";
import { useState,useCallback,memo } from "react";
import "../css/Twitter.css";
const initialDummyTweets = [
  { id: 0, content: "Hello World!", likesCount: 5, createdAt: Date.now() },
  { id: 1, content: "Learning React is fun!", likesCount: 10, createdAt: Date.now() },
  { id: 2, content: "Just had a great coffee.", likesCount: 2, createdAt: Date.now() },
];

const MemoisedAddTweet = memo(AddTweet);
const MemoisedTweetList = memo(TweetList);

const Twitter = () => {
  const [tweets, setTweets] = useState(initialDummyTweets);

  const handleAddTweet = useCallback((newTweetContent) => {
    let nextId = tweets.length > 0 ? tweets[tweets.length - 1].id + 1: 0;
    const newTweet = {
      id: nextId,
      content: newTweetContent,
      likesCount: Math.floor(Math.random() * 10),
      createdAt: Date.now(),
    };
    setTweets([...tweets, newTweet]);
  }, [tweets]);
  const handleEditTweet = useCallback((id, updatedContent) => {
    const updatedTweets = tweets.map(tweet => 
      tweet.id === id ? { ...tweet, content: updatedContent } : tweet
    );
    setTweets(updatedTweets);
  }, [tweets]);
  const sortTweetsBYDate = useCallback((tweetsArray) => {
    return tweetsArray.sort((a, b) => b.createdAt - a.createdAt);
  }, [tweets]);

  return (
    <div className="twitter-app">
      <div className="twitter-actions">
      <MemoisedAddTweet onAddTweet={handleAddTweet} />
      <div className="tweets-sort">
      <button onClick={() => setTweets(sortTweetsBYDate([...tweets]))}>Sort by Date</button>
      </div>
      </div>
      <MemoisedTweetList tweets={tweets} onEditTweet={handleEditTweet} />
    </div>
  );
};

export default Twitter;
