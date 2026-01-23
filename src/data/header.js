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

export const headerMenus = [
    {
        title:"홈",
        icon: <FaHome />,
        src: "/"
    },
    {
        title:"추천 영상",
        icon: <FaVideo />,
        src: "/today"
    },
    {
        title:"추천 음악",
        icon: <IoIosMusicalNotes />,
        src: "/music"
    },
    {
        title:"추천 영화",
        icon: <MdLocalMovies />,
        src: "/movie"
    },
    {
        title:"추천 도서",
        icon: <FaBookBookmark />,
        src: "/book"
    },
    {
        title:"추천 애니",
        icon: <FiCloudSnow />,
        src: "/anime"
    },
    {
        title:"유튜브 사이트",
        icon: <FaYoutube />,
        src: "/youtube"
    }
];

export const searchKeyword = [
    {
        title: "MyYoutube",
        src: '/search/youtube'
    },
    {
        title: "HTML",
        src: '/search/html'
    },
    {
        title: "CSS",
        src: '/search/css'
    },
    {
        title: "JavaScript",
        src: '/search/javascript'
    },
    {
        title: "React",
        src: '/search/react'
    },
    {
        title: "JAVA",
        src: '/search/java'
    },
    {
        title: "ORACLE",
        src: '/search/oracle'
    },
    {
        title: "SPRING",
        src: '/search/spring'
    }

];

export const snsLink = [
    {
        icon: <FaGithub />,
        src: 'https://github.com'
    },
    {
        icon: <FaYoutube />,
        src: 'https://youtube.com'
    },
    {
        icon: <FcGoogle />,
        src: 'https://google.com'
    },
    {
        icon: <FaInstagram />,
        src: 'https://instagram.com'
    },
];