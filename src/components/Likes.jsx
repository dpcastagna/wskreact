import {useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks';

const Likes = ({media_id}) => {
  const [likeCount, setLikeCount] = useState(0);

  const [userLike, setUserLike] = useState(null);

  const {getLikeCountByMediaId, getUserLike, postLike, deleteLike} = useLike();
  const token = localStorage.getItem('token');
  // console.log(media_id);
  const handleClick = async () => {
    if (!token) {
      return;
    }
    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        await postLike(media_id, token);
        const response = await getUserLike(media_id, token);
        setUserLike(response);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const getLikes = async () => {
      try {
        const response = await getLikeCountByMediaId(media_id);
        // console.log(response);
        setLikeCount(response.count);
      } catch (error) {
        console.log(error.message);
      }
    };
    getLikes();
  }, [userLike, media_id]);

  useEffect(() => {
    const fetchUserLikes = async () => {
      try {
        if (!token) {
          setUserLike(null);
          return;
        }

        const response = await getUserLike(media_id, token);
        // console.log(response);
        setUserLike(response);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchUserLikes();
  }, [media_id]);

  return (
    <button
      onClick={handleClick}
      className={`my-2.5 rounded-md p-2.5 text-white
        transition-all duration-300 hover:scale-105
        disabled:cursor-not-allowed disabled:opacity-50
        ${userLike ? 'bg-pink-400 hover:bg-slate-400' : 'bg-slate-400 hover:bg-pink-400'}`}
    >
      {userLike ? 'You liked this!❤️' : 'Not liked yet💔'} {likeCount}
    </button>
  );
};

export default Likes;
