import React from 'react'
import { snsLink } from '../../data/header'
import { Link, useLocation } from 'react-router-dom'

const Sns = () => {
  const location = useLocation();
  console.log(location);
  return (
    <div className='header__sns'>
        <ul>
            {
                snsLink.map((sns, key)=>(
                    <li key={key} className={location.pathname === sns.src ? 'active' : ''}>
                        <a href={sns.src} target='_blank'>
                            <span>{sns.icon}</span>
                        </a>
                    </li>
                ))}                
        </ul>
    </div>
  )
}

export default Sns