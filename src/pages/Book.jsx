import React, { useEffect, useState } from 'react'
import Main from '../components/section/Main'
import { bookText } from '../data/book'
import VideoCard from '../components/video/VideoCard'

const Book = () => {
  const[loading, setLoading] = useState(true);

  useEffect(()=>{
      setTimeout(() => {
          setLoading(false)
      }, 300);
  },[]);

  const bookClass = loading ? 'isloading' : 'isloaded';  
  return (
    <Main>
      <section id='book' className={bookClass}>
        <h2>📖추천 도서</h2>
        <div className='video__inner'>
          <VideoCard videos={bookText} />
        </div>
      </section>
    </Main>
  )
}

export default Book