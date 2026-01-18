import Tweet from './Tweet'
import '../css/TweetList.css';
const TweetList = ({tweets,onEditTweet}) => {
  return (
    <div className='tweet-lists'>
      {tweets.map(tweet => (
        <Tweet key={tweet.id} tweetId={tweet.id} content={tweet.content} likesCount={tweet.likesCount} createdAt={tweet.createdAt} onEditTweet={onEditTweet} />
      ))}
    </div>
  )
}

export default TweetList