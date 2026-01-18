import Tweet from './Tweet'
import '../css/TweetList.css';
const TweetList = ({tweets}) => {
  return (
    <div className='tweet-lists'>
      {tweets.map(tweet => (
        <Tweet key={tweet.id} content={tweet.content} likesCount={tweet.likesCount} createdAt={tweet.createdAt} />
      ))}
    </div>
  )
}

export default TweetList