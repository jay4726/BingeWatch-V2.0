import React,{useState,useEffect} from 'react';
import axios from 'axios';
import Slider from './Slider'; 
import { Link } from 'react-router-dom';

// Import all your images here

import small_img2 from '../assets/images/watch.png';
import small_img3 from '../assets/images/Season.png';
import small_img1 from '../assets/images/duration.png';
import star4 from '../assets/images/star4.png';
import starhalf from '../assets/images/star4.5.png';
import slideCarousleVideo1 from '../assets/images/Trailer/Trailer.mp4'
import slideCarousleVideo2 from '../assets/images/Trailer/Trailer2.mp4'
import slideCarousleVideo3 from '../assets/images/Trailer/Trailer1.mp4'
import slide1 from '../assets/images/slide1.png';
import slide2 from '../assets/images/slide2.png';
import slide3 from '../assets/images/slide3.png';
import slide4 from '../assets/images/slide4.png';
import slide5 from '../assets/images/slide5.png';
import slide6 from '../assets/images/slide6.png';
import slide7 from '../assets/images/slide7.png';
import slide8 from '../assets/images/slide8.png';
import slide9 from '../assets/images/slide9.png';
import slide10 from '../assets/images/tranding-2.png';
import slide11 from '../assets/images/tranding-1.png';
import slide12 from '../assets/images/tranding-3.png';
import slide13 from '../assets/images/tranding-4.png';
import slide14 from '../assets/images/tranding-5.png';
import slide15 from '../assets/images/new1.png';
import slide16 from '../assets/images/new2.png';
import slide17 from '../assets/images/new3.png';
import slide18 from '../assets/images/new4.png';
import slide19 from '../assets/images/new5.png';
import slide20 from '../assets/images/must1.jpg';
import slide21 from '../assets/images/must2.png';
import slide22 from '../assets/images/must3.png';
import slide23 from '../assets/images/must4.png';
import slide24 from '../assets/images/slide24.png';
import slide25 from '../assets/images/slide25.png';
import slide26 from '../assets/images/slide26.png';
import slide27 from '../assets/images/slide27.png';
import slide28 from '../assets/images/slide28.png';
import slide29 from '../assets/images/slide29.png';
import slide30 from '../assets/images/slide30.png';
import slide31 from '../assets/images/slide31.png';
import slide32 from '../assets/images/slide32.png';
import slide33 from '../assets/images/slide33.png';
import slide34 from '../assets/images/slide34.png';
import slide35 from '../assets/images/slide35.png';
import slide36 from '../assets/images/slide36.png';
import slide37 from '../assets/images/slide37.png';
import slide38 from '../assets/images/slide38.png';
import slide39 from '../assets/images/slide39.png';
import slide40 from '../assets/images/slide40.jfif';
import slide41 from '../assets/images/slide41.jfif';


// Movie Trailer
import Pathan from '../assets/images/Trailer/Pathan.mp4'
import MORBIUS from '../assets/images/Trailer/MORBIUS.mp4'
import AntMan from '../assets/images/Trailer/AntMan.mp4'
import Sooraj from '../assets/images/Trailer/Sooraj.mp4'
import BhaiJann from '../assets/images/Trailer/BhaiJann.mp4'
import Adipurush from '../assets/images/Trailer/Adipurush.mp4'
import SunCity from '../assets/images/Trailer/SunCity.mp4'
import Tomorrow from '../assets/images/Trailer/Tomorrow.mp4'
import MissFire from '../assets/images/Trailer/MissFire.mp4'
import Munjya from '../assets/images/Trailer/MunjyaTrailer.mp4'
import BladeRunner from '../assets/images/Trailer/BladeRunner.mp4'
import GrayMan from '../assets/images/Trailer/T1899.mp4'
import MoneyHeist from '../assets/images/Trailer/MoneyHeist.mp4'
import Lucifer from '../assets/images/Trailer/Lucifer.mp4'
import PeakyBlinders from '../assets/images/Trailer/PeakyBlinders.mp4'
import HighTown from '../assets/images/Trailer/HighTown.mp4'
import Breath from '../assets/images/Trailer/Breath.mp4'
import Mirzapur from '../assets/images/Trailer/Mirzapur.mp4'
import Duranga from '../assets/images/Trailer/Duranga.mp4'
import Mai from '../assets/images/Trailer/Mai.mp4'
import Foreigner from '../assets/images/Trailer/Forigner.mp4'
import DarkMatter from '../assets/images/Trailer/DarkMatter.mp4'
import A2 from '../assets/images/Trailer/A2.mp4'

const imageMap = {
    'DarkMatter': DarkMatter,
    'GrayMan': GrayMan,
    'slideCarousleVideo2': slideCarousleVideo2
};

const sliders = [
    {
        id: 1,
        title: 'Our Genres',
        sliderName: 'swiper-container1',
        slideNum: '5',
        slides: [
            { title: 'Action', image: slide1, index: 0, link: '#!' },
            { title: 'Adventure', image: slide2, link: '#!' },
            { title: 'Comedy', image: slide3, link: '#!' },
            { title: 'Drama', image: slide4, link: '#!' },
            { title: 'Horror', image: slide5, link: '#!' },
            { title: 'Action', image: slide1, link: '#!' },
            { title: 'Adventure', image: slide2, link: '#!' },
            { title: 'Comedy', image: slide3, link: '#!' },
            { title: 'Drama', image: slide4, link: '#!' },
            { title: 'Horror', image: slide5, link: '#!' },
        ],
    },
    {
        id: 2,
        title: 'Popular Top 10 In Genres',
        sliderName: 'swiper-container2',
        slideNum: '4',
        slides: [
            { title: 'Action', top10: 'Top 10 In', image: slide6, link: '#!' },
            { title: 'Adventure', top10: 'Top 10 In', image: slide7, link: '#!' },
            { title: 'Comedy', top10: 'Top 10 In', image: slide8, link: '#!' },
            { title: 'Drama',  top10: 'Top 10 In', image: slide9, link: '#!' },
            { title: 'Action', top10: 'Top 10 In', image: slide6, link: '#!' },
            { title: 'Adventure', top10: 'Top 10 In', image: slide7, link: '#!' },
            { title: 'Comedy', top10: 'Top 10 In', image: slide8, link: '#!' },
            { title: 'Drama',  top10: 'Top 10 In', image: slide9, link: '#!' },
        ],
    },
    {
        id: 3,
        title: 'Trending Now',
        sliderName: 'swiper-container3',
        slideNum: '5',
        slides: [
            { duration: '1h 30min', video:MORBIUS, Movie_Name:"Morbius", views : '2K', small_img1: small_img1, small_img2: small_img2, image: slide10, link: '#!' },
            { duration: '1h 57min', video:BhaiJann, Movie_Name:"Kisi Ka Bhai Kisi Ki Jaan", views : '1.8K', small_img1: small_img1, small_img2: small_img2, image: slide11, link: '#!' },
            { duration: '2h 10min', video:Sooraj, Movie_Name:"Sooraj Pe Mangal Bhari", views : '3K', small_img1: small_img1, small_img2: small_img2, image: slide12, link: '#!' },
            { duration: '2h 20min', video:Pathan, Movie_Name:"Pathan", views : '5K', small_img1: small_img1, small_img2: small_img2, image: slide13, link: '#!' },
            { duration: '1h 42min', video:AntMan, Movie_Name:"Ant-Man", views : '15K', small_img1: small_img1, small_img2: small_img2,  image: slide14, link: '#!' },
            { duration: '1h 30min', video:MORBIUS, Movie_Name:"Morbius", views : '2K', small_img1: small_img1, small_img2: small_img2, image: slide10, link: '#!' },
            { duration: '1h 57min', video:BhaiJann, Movie_Name:"Kisi Ka Bhai Kisi Ki Jaan", views : '1.8K', small_img1: small_img1, small_img2: small_img2, image: slide11, link: '#!' },
            { duration: '2h 10min', video:Sooraj, Movie_Name:"Sooraj Pe Mangal Bhari", views : '3K', small_img1: small_img1, small_img2: small_img2, image: slide12, link: '#!' },
            { duration: '2h 20min', video:Pathan, Movie_Name:"Pathan", views : '5K', small_img1: small_img1, small_img2: small_img2, image: slide13, link: '#!' },
            { duration: '1h 42min', video:AntMan, Movie_Name:"Ant-Man", views : '15K', small_img1: small_img1, small_img2: small_img2,  image: slide14, link: '#!' },
        ],
    },
    {
        id: 4,
        title: 'New Releases',
        sliderName: 'swiper-container4',
        slideNum: '5',
        slides: [
            { date: 'Released at 14 April 2023',  video:A2, Movie_Name:"Aashiqui 2",  image: slide41, link: '#!' },
            { date: 'Released at 22 April 2023', video:Foreigner, Movie_Name:"The Foreigner", image: slide16, link: '#!' },
            { date: 'Released at 13 April 2023', video:SunCity, Movie_Name:"Sun City", image: slide17, link: '#!' },
            { date: 'Released at 19 April 2023', video:Tomorrow, Movie_Name:"The Tomorrow War", image: slide18, link: '#!' },
            { date: 'Released at 11 April 2023', video:MissFire, Movie_Name:"MissFire", image: slide19, link: '#!' },
            { date: 'Released at 14 April 2023', video:A2, Movie_Name:"Aashiqui 2",  image: slide41, link: '#!' },
            { date: 'Released at 22 April 2023', video:Foreigner, Movie_Name:"The Foreigner", image: slide16, link: '#!' },
            { date: 'Released at 13 April 2023', video:SunCity, Movie_Name:"Sun City", image: slide17, link: '#!' },
            { date: 'Released at 19 April 2023', video:Tomorrow, Movie_Name:"The Tomorrow War", image: slide18, link: '#!' },
            { date: 'Released at 11 April 2023', video:MissFire, Movie_Name:"MissFire", image: slide19, link: '#!' },
        ],
    },
    {
        id: 5,
        title: 'Must - Watch Movies',
        sliderName: 'swiper-container5',
        slideNum: '4',
        slides: [
            { duration: '1h 57min', views : '20K', video:slideCarousleVideo3, Movie_Name:"Kantara", small_img1: small_img1, rate: starhalf, image: slide21, link: '#!' },
            { duration: '2h 30min', views : '20K', video:Munjya, Movie_Name:"Munjya", small_img1: small_img1, rate: star4,  image: slide20, link: '#!' },
            { duration: '1h 42min', views : '5K', video:BladeRunner, Movie_Name:"Blade Runner 2049", small_img1: small_img1, rate: star4, image: slide22, link: '#!' },
            { duration: '2h 50min', views : '1K', video:Adipurush, Movie_Name:"Adipurush", small_img1: small_img1, rate: star4, image: slide23, link: '#!' },
            { duration: '1h 57min', views : '20K', video:slideCarousleVideo3, Movie_Name:"Kantara", small_img1: small_img1, rate: starhalf, image: slide21, link: '#!' },
            { duration: '2h 30min', views : '20K', video:Munjya, Movie_Name:"Munjya", small_img1: small_img1, rate: star4,  image: slide20, link: '#!' },
            { duration: '1h 42min', views : '5K', video:BladeRunner, Movie_Name:"Blade Runner 2049", small_img1: small_img1, rate: star4, image: slide22, link: '#!' },
            { duration: '2h 50min', views : '1K',  video:Adipurush, Movie_Name:"Adipurush", small_img1: small_img1, rate: star4, image: slide23, link: '#!' },
        ],
    },
    {
        id: 6,
        title: 'Our Genres',
        sliderName: 'swiper-container6',
        slideNum: '5',
        slides: [
            { title: 'Action', image: slide1, link: '#!' },
            { title: 'Adventure', image: slide2, link: '#!' },
            { title: 'Comedy', image: slide3, link: '#!' },
            { title: 'Drama', image: slide4, link: '#!' },
            { title: 'Horror', image: slide5, link: '#!' },
            { title: 'Action', image: slide1, link: '#!' },
            { title: 'Adventure', image: slide2, link: '#!' },
            { title: 'Comedy', image: slide3, link: '#!' },
            { title: 'Drama', image: slide4, link: '#!' },
            { title: 'Horror', image: slide5, link: '#!' },

        ],
    },
    {
        id: 7,
        title: 'Popular Top 10 In Genres',
        sliderName: 'swiper-container7',
        slideNum: '4',
        slides: [
            { title: 'Action', top10: 'Top 10 In', image: slide24, link: '#!' },
            { title: 'Adventure', top10: 'Top 10 In', image: slide25, link: '#!' },
            { title: 'Comedy', top10: 'Top 10 In', image: slide26, link: '#!' },
            { title: 'Drama',  top10: 'Top 10 In', image: slide27, link: '#!' },
            { title: 'Action', top10: 'Top 10 In', image: slide24, link: '#!' },
            { title: 'Adventure', top10: 'Top 10 In', image: slide25, link: '#!' },
            { title: 'Comedy', top10: 'Top 10 In', image: slide26, link: '#!' },
            { title: 'Drama',  top10: 'Top 10 In', image: slide27, link: '#!' },

        ],
    },
    {
        id: 8,
        title: 'Trending Shows Now',
        sliderName: 'swiper-container8',
        slideNum: '4',
        slides: [
            { duration: '8h 30min', views : '1 Season', video:DarkMatter, Movie_Name:"Dark Matter", small_img1: small_img1, small_img2: small_img3, image: slide40, link: '#!' },
            { duration: '12h 57min', views : '5 Season', video:MoneyHeist, Movie_Name:"Money Heist", small_img1: small_img1, small_img2: small_img3, image: slide29, link: '#!' },
            { duration: '14h 10min', views : '3 Season', video:Lucifer, Movie_Name:"Lucifer", small_img1: small_img1, small_img2: small_img3, image: slide30, link: '#!' },
            { duration: '7h 20min', views : '1 Season', video:GrayMan, Movie_Name:"1899", small_img1: small_img1, small_img2: small_img3, image: slide31, link: '#!' },
            { duration: '8h 30min', views : '1 Season', video:DarkMatter, Movie_Name:"Dark Matter", small_img1: small_img1, small_img2: small_img3, image: slide40, link: '#!' },            
            { duration: '12h 57min', views : '5 Season', video:MoneyHeist, Movie_Name:"Money Heist", small_img1: small_img1, small_img2: small_img3, image: slide29, link: '#!' },
            { duration: '14h 10min', views : '3 Season', video:Lucifer, Movie_Name:"Lucifer", small_img1: small_img1, small_img2: small_img3, image: slide30, link: '#!' },
            { duration: '7h 20min', views : '1 Season', video:GrayMan, Movie_Name:"1899", small_img1: small_img1, small_img2: small_img3, image: slide31, link: '#!' },
        ],
    },
    {
        id: 9,
        title: 'New Released Shows',
        sliderName: 'swiper-container9',
        slideNum: '4',
        slides: [
            { duration: '12h 30min', views : '4 Season',  video:HighTown, Movie_Name:"HighTown", small_img1: small_img1, small_img2: small_img3, image: slide32, link: '#!' },
            { duration: '7h 57min', views : '2 Season',   video:Mirzapur, Movie_Name:"Mirzapur", small_img1: small_img1, small_img2: small_img3, image: slide33, link: '#!' },
            { duration: '8h 10min', views : '4 Season',   video:Breath, Movie_Name:"Breath In to The Shadows", small_img1: small_img1, small_img2: small_img3, image: slide34, link: '#!' },
            { duration: '10h 20min', views : '3 Season',  video:PeakyBlinders, Movie_Name:"Peaky Blinders", small_img1: small_img1, small_img2: small_img3, image: slide35, link: '#!' },
            { duration: '12h 30min', views : '5 Season',  video:HighTown, Movie_Name:"HighTown", small_img1: small_img1, small_img2: small_img3, image: slide32, link: '#!' },
            { duration: '7h 57min', views : '2 Season',   video:Mirzapur, Movie_Name:"Mirzapur", small_img1: small_img1, small_img2: small_img3, image: slide33, link: '#!' },
            { duration: '8h 10min', views : '4 Season',   video:Breath, Movie_Name:"Breath In to The Shadows", small_img1: small_img1, small_img2: small_img3, image: slide34, link: '#!' },
            { duration: '10h 20min', views : '3 Season',  video:PeakyBlinders, Movie_Name:"Peaky Blinders", small_img1: small_img1, small_img2: small_img3, image: slide35, link: '#!' },
        ],
    },
    {
        id: 10,
        title: 'Must - Watch Shows',
        sliderName: 'swiper-container10',
        slideNum: '4',
        slides: [
            { duration: '11h 57min', views : '20K', video:Duranga, Movie_Name:"Duranga", small_img1: small_img1, rate: starhalf, image: slide36, link: '#!' },
            { duration: '12h 57min', views : '20K', video:MoneyHeist, Movie_Name:"Money Heist",  small_img1: small_img1, rate: star4,  image: slide37, link: '#!' },
            { duration: '8h 42min', views : '5K',   video:Mai, Movie_Name:"Mai",  small_img1: small_img1, rate: star4, image: slide38, link: '#!' },
            { duration: '8h 30min', views : '1K',   video:slideCarousleVideo2, Movie_Name:"Stranger Things", small_img1: small_img1, rate: star4, image: slide39, link: '#!' },
            { duration: '11h 57min', views : '20K', video:Duranga, Movie_Name:"Duranga", small_img1: small_img1, rate: starhalf, image: slide36, link: '#!' },
            { duration: '12h 57min', views : '20K', video:MoneyHeist, Movie_Name:"Money Heist",  small_img1: small_img1, rate: star4,  image: slide37, link: '#!' },
            { duration: '8h 42min', views : '5K',   video:Mai, Movie_Name:"Mai",  small_img1: small_img1, rate: star4, image: slide38, link: '#!' },
            { duration: '8h 30min', views : '1K',   video:slideCarousleVideo1, Movie_Name:"Stranger Things", small_img1: small_img1, rate: star4, image: slide39, link: '#!' },
        ],
    },
];

const MoviesPage = () => {

    const [carouselSlides, setCarouselSlides] = useState([]);
    const [slideStates, setSlideStates] = useState([]);

    const moviesSliders = sliders.filter(slider => slider.sliderName === 'swiper-container1' || slider.sliderName === 'swiper-container2' || slider.sliderName === 'swiper-container3' || slider.sliderName === 'swiper-container4' || slider.sliderName === 'swiper-container5');
    // const showsSliders = sliders.filter(slider => slider.sliderName === 'swiper-container6' || slider.sliderName === 'swiper-container7');
   
    useEffect(() => {
        axios.get('https://server-production-f59c.up.railway.app/api/carousel')
            .then(response => {
                const data = response.data.myData; 
                
                const slidesWithImages = data.map(slide => ({
                    ...slide,
                    image: imageMap[slide.image]
                }));

                setCarouselSlides(slidesWithImages);
                setSlideStates(slidesWithImages.map(() => ({
                    plusIcon: 'fa-plus', 
                    thumbsUpColor: ''
                })));
            })
            .catch(error => {
                console.error('There was an error fetching the carousel data!', error);
            });
    }, []);

    const handlePlusClick = (index) => {
        setSlideStates(prevStates => {
            const newStates = [...prevStates];
            newStates[index].plusIcon = newStates[index].plusIcon === 'fa-plus' ? 'fa-check' : 'fa-plus';
            return newStates;
        });
    };

    const handleThumbsClick = (index) => {
        setSlideStates(prevStates => {
            const newStates = [...prevStates];
            newStates[index].thumbsUpColor = newStates[index].thumbsUpColor === '#E50000' ? '' : '#E50000';
            return newStates;
        });
    };

    return (
        <>
            {/* MoviePage Slider */} 
            <section className="movipag_slide_sec">
                <div className="container">
                    <div className="moviepag_car">
                        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                            <div className="carousel-inner">
                                {carouselSlides.map((slide, index) => (
                                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                                        <Link to={`/movie-show/${encodeURIComponent(slide.title)}`}>
                                            <video className="d-block w-100" alt={`Slide ${index + 1}`} autoPlay muted playsInline loop>
                                                <source src={slide.image} type='video/mp4' />
                                            </video>
                                        </Link>
                                        <div className="carousel-caption">
                                            <h2 className="heading_title">{slide.title}</h2>
                                            <p className="heading_text d-none d-lg-block">{slide.description}</p>
                                            <div className="slider_btns">
                                                <Link to={`/movie-show/${encodeURIComponent(slide.title)}`}>
                                                    <a href="#!" className="play">
                                                        <i className="fa-solid fa-play"></i>Play Now
                                                    </a>
                                                </Link>

                                                <div className="slider_sub_btn">
                                                    <a href='javascript:void(0)' onClick={() => handlePlusClick(index)}>
                                                        <i className={`fa-solid ${slideStates[index]?.plusIcon}`}></i>
                                                    </a>
                                                    <a href='javascript:void(0)' onClick={() => handleThumbsClick(index)}>
                                                        <i
                                                            className="fa-solid fa-thumbs-up"
                                                            style={{ color: slideStates[index]?.thumbsUpColor }}
                                                            id="thumb"
                                                        ></i>
                                                    </a>
                                                    <a href="#!">
                                                        <i className="fa-solid fa-volume-high"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            {/* MoviePage Slider */}

            {/* Movies-Show Section */}
            <section className="movie_sec ">
                <div className="container">
                    <div className=''>
                        <div className="movie_box" data-aos="fade-up" data-aos-duration="1500">
                            <div className="title_btn">
                                <a href="#!" className="play">Movies</a>
                            </div>
                            <div>
                                {moviesSliders.map((slider, index) => (
                                    <Slider key={index} title={slider.title} sliderName={slider.sliderName} slideNum={slider.slideNum} slides={slider.slides} />
                                ))}
                            </div>
                        </div>
                        <div className="movie_box" id='shows' data-aos="fade-up" data-aos-duration="1500">
                            <div className="title_btn">
                                <a href="#!" className="play">Shows</a>
                            </div>
                            <div>
                                {sliders.map((slider, index) => {
                                        if (slider.sliderName === 'swiper-container6' || slider.sliderName === 'swiper-container7' || slider.sliderName === 'swiper-container8' || slider.sliderName === 'swiper-container9' || slider.sliderName === 'swiper-container10') {
                                            return (
                                                <Slider key={index} title={slider.title} sliderName={slider.sliderName} slideNum={slider.slideNum} slides={slider.slides} />
                                            );
                                        }
                                        return null;
                                    })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Movies-Show Section */}
            
            {/* Free Trail */}
            <section className='free_trail_sec'>
                <div className="container">
                    <div className="free_trail">
                        <div className="common_top">
                            <div className="faq_title">
                                <h2 className="heading_title">Start your free trial today!</h2>
                                <p className="heading_text">This is a clear and concise call to action that encourages users to sign up for a free trial of BingeWatch.</p>
                            </div>
                            <div className="">
                                <a href="/Subscriptions">Start a Free Trail</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Free Trail */}
        </>
    );
};

export default MoviesPage;
