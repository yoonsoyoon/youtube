import React, { useEffect, useState } from 'react'
import Main from '../components/section/Main'
import VideoCard from '../components/video/VideoCard'

import { movieText } from '../data/movie'

const Movie = () => {
  const[loading, setLoading] = useState(true);

  useEffect(()=>{
      setTimeout(() => {
          setLoading(false)
      }, 300);
  },[]);

  const movieClass = loading ? 'isloading' : 'isloaded';

  return (
    <Main>
      <section id='movie' className={movieClass}>
        <h2>🌱추천 영화</h2>
        <div className='video__inner'>
          <VideoCard videos={movieText} />
        </div>
      </section>
    </Main>    
  )
}
export default Movie