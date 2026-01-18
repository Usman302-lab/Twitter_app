import TweetList from "./TweetList.jsx";
import AddTweet from "./AddTweet.jsx";
import { useState } from "react";

const initialDummyTweets = [
  { id: 0, content: "Hello World!", likesCount: 5, createdAt: Date.now() },
  { id: 1, content: "Learning React is fun!", likesCount: 10, createdAt: Date.now() },
  { id: 2, content: "Just had a great coffee.", likesCount: 2, createdAt: Date.now() },
];

const Twitter = () => {
  const [tweets, setTweets] = useState(initialDummyTweets);
  const handleAddTweet = (newTweetContent) => {
    let nextId = tweets.length > 0 ? tweets[tweets.length - 1].id + 1: 0;
    const newTweet = {
      id: nextId,
      content: newTweetContent,
      likesCount: Math.floor(Math.random() * 10),
      createdAt: Date.now(),
    };
    setTweets([...tweets, newTweet]);
  };
  const handleEditTweet = (id, updatedContent) => {
    const updatedTweets = tweets.map(tweet => 
      tweet.id === id ? { ...tweet, content: updatedContent } : tweet
    );
    setTweets(updatedTweets);
  }

  return (
    <>
      <AddTweet onAddTweet={handleAddTweet} />
      <TweetList tweets={tweets} onEditTweet={handleEditTweet} />
    </>
  );
};

export default Twitter;
