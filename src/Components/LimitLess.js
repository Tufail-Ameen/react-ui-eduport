import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleXmark } from '@fortawesome/free-regular-svg-icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

import WebDesign from './WebDesign';
import Development from './Development';
import Graphicdesign from '../Graphicdesign';
import Marketing from '../Marketing';
import Finance from '../Finance';

export default function LimitLss() {
    const [showOverlay, setShowOverlay] = useState(false);

    const [click, setClick] = useState("one");

    const handelDevelopmentBtn = (id) => {
        // alert(id);
        setClick(id);
    }

    const playvideo = () => {
        setShowOverlay(true);
    }



    return (
        <>
            {showOverlay && (
                <div className="video-overlay">
                    <iframe
                        src="https://www.youtube.com/embed/tXHviS-4ygo?si=DPnAF9bE_R7CY-6j"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                    <button className="close-button" style={{ color: 'white' }} ><FontAwesomeIcon icon={faXmark} onClick={() => setShowOverlay()} /></button>
                </div>
            )}
            {/* Limitless */}
            <div className='row m-0 p-0 mt-5 pt-5'>
                <div className='col-1' ></div>
                <div className='col-5 mt-5 pt-5' >
                    <h1 className='Limitlessheading'>Limitless learning at <br /> your fingertips</h1>
                    <p className='Limitlesspara pt-3'>Online learning and teaching marketplace with 5K+ courses & 10M students. Taught by experts to help you acquire new skills.</p>

                    <div className='row'>
                        <div className='col-4 greycolor pb-3' style={{ display: "flex", alignItems: "center" }}>
                            <div className='' style={{ height: "16px", width: "16px", display: "flex", alignItems: "center" }} >
                                <img src='./patch-check-fill-svgrepo-com.svg' alt='Imgae Not Found' className='img-fluid'></img>
                            </div>
                            <span className='ms-1' style={{ display: "flex", alignItems: "center" }} >Learn with experts</span>
                        </div>

                        <div className='col-3 greycolor pb-3 p-0' style={{ display: "flex", alignItems: "center" }}>
                            <div className='' style={{ height: "16px", width: "16px", display: "flex", alignItems: "center" }} >
                                <img src='./patch-check-fill-svgrepo-com.svg' alt='Imgae Not Found' className='img-fluid'></img>
                            </div>
                            <span className='ms-1' style={{ display: "flex", alignItems: "center" }} >Get certificate</span>
                        </div>

                        <div className='col-4 greycolor pb-3 p-0' style={{ display: "flex", alignItems: "center" }}>
                            <div className='' style={{ height: "16px", width: "16px", display: "flex", alignItems: "center" }} >
                                <img src='./patch-check-fill-svgrepo-com.svg' alt='Imgae Not Found' className='img-fluid'></img>
                            </div>
                            <span className='ms-1' style={{ display: "flex", alignItems: "center" }} >Get membership</span>
                        </div>
                    </div>

                    <div className='row'>
                        {/* Get Started */}
                        <div className='col-4'>
                            <a href='#' class="btn btn-lg btn-danger-soft me-2 mb-4 mb-sm-0 px-4 getstarted" > Get Started </a>
                        </div>

                        {/* Watch Video */}
                        <div className='col-6'>
                            <div className='row' onClick={() => playvideo()}>

                                <div className='col-3' >
                                    <div className='playBtn'>
                                        <img src='../play-button-svgrepo-com.svg' className='img-fluid' ></img>
                                    </div>
                                </div>

                                <div className='col-8 m-0 p-0 pt-2 ps-2' style={{ "fontWeight": "600", "fontSize": "16px" }}>
                                    Watch Video
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Image */}
                <div className='col-5 text-center limitLess'>
                    <div className='blobparent'>
                        <img className='blobblue img-fluid' src='../blob (1).svg' ></img>
                    </div>
                    <div className='imageparent'>
                        <img src='../Limitless.png' className='boy-image img-fluid' />
                    </div>
                </div>
            </div >

            {/* Services */}
            <div div className='row m-0 p-0' >
                <div className='col-md-12 my-2'>
                    <div className='serviceBox my-5'>

                        <div className='p-3' style={{ "backgroundColor": "#F7C32E26", "display": "flex" }}>
                            <span style={{ "color": "#F3C02E", "fontSize": "40px" }}>
                                <i className="fa-solid fa-display"></i>

                            </span>
                            <div className='px-3 pt-2'>
                                <h5 className='servicepartheading m-0 p-0'>10K</h5>
                                <p className='servicepartpara'>Online Courses</p>
                            </div>
                        </div>

                        <div className='p-3' style={{ "backgroundColor": "#1D3B531A", "display": "flex" }}>
                            <span style={{ "color": "#2C485E", "fontSize": "40px" }}>
                                <i className="fa-solid fa-user-tie"></i>
                            </span>
                            <div className='px-3 pt-2'>
                                <h5 className='servicepartheading m-0 p-0'>200+</h5>
                                <p className='servicepartpara'>Expert Tutors</p>
                            </div>
                        </div>

                        <div className='p-3' style={{ "backgroundColor": "#6F42C11A", "display": "flex" }}>
                            <span style={{ "color": "#754AC4", "fontSize": "40px" }}>
                                <i className="fa-solid fa-user-graduate"></i>
                            </span>
                            <div className='px-3 pt-2'>
                                <h5 className='servicepartheading m-0 p-0'>60K+</h5>
                                <p className='servicepartpara'>Online Students</p>
                            </div>
                        </div>

                        <div className='p-3' style={{ "backgroundColor": "#17A2B81A", "display": "flex" }}>
                            <span style={{ "color": "#2EABBF", "fontSize": "40px" }}>
                                <i className="fa-solid fa-circle-check"></i>
                            </span>
                            <div className='px-3 pt-2'>
                                <h5 className='servicepartheading m-0 p-0'>6K+</h5>
                                <p className='servicepartpara'>Certified Courses</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

            {/* Most Popular Courses */}
            <div div className='row m-0 p-0' >
                <div className='col-12 text-center'>
                    <h1 className='HeadingPopular'>Most Popular Courses</h1>
                    <p className='paraPopular'>Choose from hundreds of courses from specialist organizations</p>
                </div>
            </div >

            {/* 5 Skills */}
            <div div className='row m-0 p-0 my-4' >
                <div className='col-1' ></div>
                <div className='col-10 p-3 rounded' style={{ "backgroundColor": "#066ac91a", "color": "#066AC9", "fontWeight": "500" }}>
                    <div className='row' >
                        <div className='col-1' ></div>
                        <div className='col-2' >
                            <button id='one' type="button" onClick={() => handelDevelopmentBtn("one")} className="btn skills" style={{ backgroundColor: click === "one" ? "#066AC9" : "", color: click === "one" ? "white" : "" }} >Web Design</button>
                        </div>
                        <div className='col-2' >
                            <button id='two' type="button" onClick={() => handelDevelopmentBtn("two")} className="btn skills" style={{ backgroundColor: click === "two" ? "#066AC9" : "", color: click === "two" ? "white" : "" }} >Development</button>
                        </div>
                        <div className='col-2'>
                            <button id='three' type="button" onClick={() => handelDevelopmentBtn("three")} className="btn skills" style={{ backgroundColor: click === "three" ? "#066AC9" : "", color: click === "three" ? "white" : "" }} >Graphic Design</button>
                        </div>
                        <div className='col-2'>
                            <button id='four' type="button" onClick={() => handelDevelopmentBtn("four")} className="btn skills" style={{ backgroundColor: click === "four" ? "#066AC9" : "", color: click === "four" ? "white" : "" }}>Marketing</button>
                        </div>
                        <div className='col-2'>
                            <button id='five' type="button" onClick={() => handelDevelopmentBtn("five")} className="btn skills" style={{ backgroundColor: click === "five" ? "#066AC9" : "", color: click === "five" ? "white" : "" }}>Finance</button>
                        </div>
                        <div className='col-1' ></div>
                    </div>
                </div>
            </div >
            <div className='col-1' ></div>


            {click === 'one' ? <WebDesign /> : ""}
            {click === 'two' ? <Development /> : ""}
            {click === 'three' ? <Graphicdesign /> : ""}
            {click === 'four' ? <Marketing /> : ""}
            {click === 'five' ? <Finance /> : ""}
        </>
    )
}
