import React from 'react'
import { FaHome } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";
import { IoIosMusicalNotes } from "react-icons/io";
import { MdLocalMovies } from "react-icons/md";
import { FaBookBookmark } from "react-icons/fa6";
import { FiCloudSnow } from "react-icons/fi";
import { FaYoutube } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Header = () => {
  return (
    <header id='header' role='banner'>
        <h1 className='header_logo'>
            <a href='/'>
                <em aria-hidden='true'></em>
                <span>youtube</span>
            </a>
        </h1>
        <nav className='header_menu'>
            <ul className='menu'>
                <li>
                    <a href='/'><FaHome />홈</a>
                </li>
                <li>
                    <a href='/today'><FaVideo />추천 영상</a>
                </li>
                <li>
                    <a href='/music'><IoIosMusicalNotes />추천 음악</a>
                </li>
                <li>
                    <a href='/movie'><MdLocalMovies />추천 영화</a>
                </li>
                <li>
                    <a href='/book'><FaBookBookmark />추천 도서</a>
                </li>
                <li>
                    <a href='/anime'><FiCloudSnow />추천 애니</a>
                </li>
                <li>
                    <a href='/youtube'><FaYoutube />유튜브 사이트</a>
                </li>
            </ul>
            <ul className='keyword'>
                <li>
                    <a href='/search/youtube'>MyYoutube</a>
                </li>
                <li>
                    <a href='/search/html'>HTML</a>
                </li>
                <li>
                    <a href='/search/css'>CSS</a>
                </li>
                <li>
                    <a href='/search/javascript'>JavaScript</a>
                </li>
                <li>
                    <a href='/search/react'>React</a>
                </li>
                <li>
                    <a href='/search/java'>JAVA</a>
                </li>
                <li>
                    <a href='/search/oracle'>ORACLE</a>
                </li>
                <li>
                    <a href='/search/spring'>SPRING</a>
                </li>
            </ul>
        </nav>
        <div className='header_sns'>
            <ul>
                <li>
                    <a href='https://github.com'><FaGithub /></a>
                </li>
                <li>
                    <a href='https://youtube.com'><FaYoutube /></a>
                </li>
                <li>
                    <a href='https://google.com'><FcGoogle /></a>
                </li>
                <li>
                    <a href='https://instagram.com'><FaInstagram /></a>
                </li>
            </ul>
        </div>
    </header>
  )
}

export default Header