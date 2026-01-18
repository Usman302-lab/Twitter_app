import Tweet from './Tweet'
import '../css/TweetList.css';
import { memo } from 'react';

const MemoisedTweet = memo(Tweet);
const TweetList = ({tweets,onEditTweet}) => {
  return (
    <div className='tweet-lists'>
      {tweets.map(tweet => (
        <MemoisedTweet key={tweet.id} tweetId={tweet.id} content={tweet.content} likesCount={tweet.likesCount} createdAt={tweet.createdAt} onEditTweet={onEditTweet} />
      ))}
    </div>
  )
}

export default TweetList