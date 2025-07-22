import { Navigation, Pagination, Scrollbar, A11y, Autoplay, Parallax } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export default () => {
    return (<>
        <div className='row m-0 p-0'>
            <div className='col-12 text-center mt-5' >
                <h2 style={{ fontWeight: "bold" }}>Our Trending Courses</h2>
                <p style={{ color: "#747579", fontSize: "13px", fontWeight: "500" }}>Check out most 🔥 courses in the market</p>
            </div>
        </div>

        <div className='row m-0 p-0 mb-5' >
            <div className='col-1' ></div>
            <div className='col-10 p-0' >
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay, Parallax]}
                    spaceBetween={50}
                    slidesPerView={3}
                    parallax={true}
                    autoplay={true}
                    pagination={{ clickable: true }}
                        >
                        {/* Slider 1 */ }
                        < SwiperSlide >
                        <div className="card h-100">
                            <img src="../slider1.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <div className='row mb-2' >
                                    <div className='col-3'>
                                        <button type="button" style={{ color: "#066AC9", backgroundColor: "#066AC91A" }} className="btn btn-sm">Design</button>
                                    </div>
                                    <div className='col-4 p-0'>
                                        <button type="button" style={{ color: "#FFFFFF", backgroundColor: "#24292D" }} className="btn btn-sm">Beginner</button>
                                    </div>
                                    <div className='col-5 text-end'>
                                        <i className="fa-regular fa-bookmark"></i>
                                    </div>
                                </div>
                                <h5 className="card-title" style={{ fontSize: "18px", fontWeight: "bold" }}>The complete Digital Marketing Course - 8 Course in 1</h5>
                                <div>
                                    <span style={{ "color": "#f7c32e" }}>4.5 </span>
                                    <span style={{ "color": "#f7c32e" }} className="fa fa-star checked"></span>
                                    <span style={{ color: "#747579" }}> (6500)</span>
                                    <span style={{ float: "right" }}>6500 <span style={{ color: "#747579" }}>(Student)</span></span>
                                </div>

                                <div className='row mt-2' >

                                    <div className='col-4 pe-0 text-start'>
                                        <span style={{ "color": "#d6293e" }}>
                                            <i className="fa-regular fa-clock"></i>
                                        </span>
                                        <span className='mx-1' style={{ "fontSize": "15px" }}>12h 56m</span>
                                    </div>

                                    <div className='col-4 p-0 m-0'>
                                        <span style={{ "color": "orange" }}>
                                            <i className="fa-regular fa-calendar-days"></i>
                                        </span>
                                        <span className='mx-1' style={{ "fontSize": "15px" }}>15 lectures</span>
                                    </div>
                                </div>


                            </div>
                            <div className="card-footer text-body-secondary border-0" style={{ backgroundColor: "white" }}>
                                <hr />

                                <div className='row' >

                                    <div className='col-7' style={{ display: "flex", alignItems: "center" }}>
                                        <div style={{ height: "45px", width: "45px" }}>
                                            <img src='../sliderfooter1.jpg' className='img-fluid rounded' ></img>
                                        </div>
                                        <span className='ms-1' style={{ color: "black" }}>Larry Lawson</span>
                                    </div>

                                    <div className='col-5' style={{ display: "flex", alignItems: "center", justifyContent: "end" }}>
                                        <span style={{ color: "#0CBC87", fontWeight: "bold", fontSize: "25px" }}>FREE</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>


            {/* Slider 2 */}
            <SwiperSlide>
                <div className="card h-100">
                    <img src="../slider2.jpg" className="card-img-top" alt="..." />
                    <div className="card-body">
                        <div className='row mb-2' >
                            <div className='col-4 me-3'>
                                <button type="button" style={{ color: "#066AC9", backgroundColor: "#066AC91A" }} className="btn btn-sm">Development</button>
                            </div>
                            <div className='col-4 p-0'>
                                <button type="button" style={{ color: "#FFFFFF", backgroundColor: "#24292D" }} className="btn btn-sm">All Level</button>
                            </div>
                            <div className='col-3 text-end'>
                                <i className="fa-regular fa-bookmark"></i>
                            </div>
                        </div>
                        <h5 className="card-title" style={{ fontSize: "18px", fontWeight: "bold" }}>Angular – The Complete Guide (2021 Edition)</h5>
                        <div>
                            <span style={{ "color": "#f7c32e" }}>4.0 </span>
                            <span style={{ "color": "#f7c32e" }} className="fa fa-star checked"></span>
                            <span style={{ color: "#747579" }}> (3500)</span>
                            <span style={{ float: "right" }}>4500 <span style={{ color: "#747579" }}>(Student)</span></span>
                        </div>

                        <div className='row mt-2' >

                            <div className='col-4 pe-0 text-start'>
                                <span style={{ "color": "#d6293e" }}>
                                    <i className="fa-regular fa-clock"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>12h 45m</span>
                            </div>

                            <div className='col-4 p-0 m-0'>
                                <span style={{ "color": "orange" }}>
                                    <i className="fa-regular fa-calendar-days"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>65 lectures</span>
                            </div>
                        </div>


                    </div>
                    <div className="card-footer text-body-secondary border-0" style={{ backgroundColor: "white" }}>
                        <hr />

                        <div className='row' >

                            <div className='col-7' style={{ display: "flex", alignItems: "center" }}>
                                <div style={{ height: "45px", width: "45px" }}>
                                    <img src='../sliderfooter2.jpg' className='img-fluid rounded' ></img>
                                </div>
                                <span className='ms-1' style={{ color: "black" }}>Billy Vasquez</span>
                            </div>

                            <div className='col-5' style={{ display: "flex", alignItems: "center", justifyContent: "end" }}>
                                <span style={{ color: "#0CBC87", fontWeight: "bold", fontSize: "25px" }}>$255</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>


            {/* Slider 3 */}
            <SwiperSlide>
                <div className="card h-100">
                    <img src="../slider3.jpg" className="card-img-top" alt="..." />
                    <div className="card-body">
                        <div className='row mb-2' >
                            <div className='col-3'>
                                <button type="button" style={{ color: "#066AC9", backgroundColor: "#066AC91A" }} className="btn btn-sm">Design</button>
                            </div>
                            <div className='col-4 p-0'>
                                <button type="button" style={{ color: "#FFFFFF", backgroundColor: "#24292D" }} className="btn btn-sm">Beginner</button>
                            </div>
                            <div className='col-5 text-end'>
                                <i className="fa-regular fa-bookmark"></i>
                            </div>
                        </div>
                        <h5 className="card-title" style={{ fontSize: "18px", fontWeight: "bold" }}>Time Management Mastery: Do More,	Stress Less</h5>
                        <div>
                            <span style={{ "color": "#f7c32e" }}>4.5 </span>
                            <span style={{ "color": "#f7c32e" }} className="fa fa-star checked"></span>
                            <span style={{ color: "#747579" }}> (2000)</span>
                            <span style={{ float: "right" }}>8000 <span style={{ color: "#747579" }}>(Student)</span></span>
                        </div>

                        <div className='row mt-2' >

                            <div className='col-4 pe-0 text-start'>
                                <span style={{ "color": "#d6293e" }}>
                                    <i className="fa-regular fa-clock"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>24h 56m</span>
                            </div>

                            <div className='col-4 p-0 m-0'>
                                <span style={{ "color": "orange" }}>
                                    <i className="fa-regular fa-calendar-days"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>55 lectures</span>
                            </div>
                        </div>


                    </div>
                    <div className="card-footer text-body-secondary border-0" style={{ backgroundColor: "white" }}>
                        <hr />

                        <div className='row' >

                            <div className='col-7' style={{ display: "flex", alignItems: "center" }}>
                                <div style={{ height: "45px", width: "45px" }}>
                                    <img src='../sliderfooter3.jpg' className='img-fluid rounded' ></img>
                                </div>
                                <span className='ms-1' style={{ color: "black" }}>Lori Stevens</span>
                            </div>

                            <div className='col-5' style={{ display: "flex", alignItems: "center", justifyContent: "end" }}>
                                <span style={{ color: "#0CBC87", fontWeight: "bold", fontSize: "25px" }}>$500</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>

            {/* Slider 4 */}
            <SwiperSlide>
                <div className="card h-100">
                    <img src="../slider4.jpg" className="card-img-top" alt="..." />
                    <div className="card-body">
                        <div className='row mb-2' >
                            <div className='col-3'>
                                <button type="button" style={{ color: "#066AC9", backgroundColor: "#066AC91A" }} className="btn btn-sm">Design</button>
                            </div>
                            <div className='col-4 p-0'>
                                <button type="button" style={{ color: "#FFFFFF", backgroundColor: "#24292D" }} className="btn btn-sm">Beginner</button>
                            </div>
                            <div className='col-5 text-end'>
                                <i className="fa-regular fa-bookmark"></i>
                            </div>
                        </div>
                        <h5 className="card-title" style={{ fontSize: "18px", fontWeight: "bold" }}>Time Management Mastery: Do More,	Stress Less</h5>
                        <div>
                            <span style={{ "color": "#f7c32e" }}>4.0 </span>
                            <span style={{ "color": "#f7c32e" }} className="fa fa-star checked"></span>
                            <span style={{ color: "#747579" }}> (2000)</span>
                            <span style={{ float: "right" }}>1200 <span style={{ color: "#747579" }}>(Student)</span></span>
                        </div>

                        <div className='row mt-2' >

                            <div className='col-4 pe-0 text-start'>
                                <span style={{ "color": "#d6293e" }}>
                                    <i className="fa-regular fa-clock"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>9h 56m</span>
                            </div>

                            <div className='col-4 p-0 m-0'>
                                <span style={{ "color": "orange" }}>
                                    <i className="fa-regular fa-calendar-days"></i>
                                </span>
                                <span className='mx-1' style={{ "fontSize": "15px" }}>21 lectures</span>
                            </div>
                        </div>


                    </div>
                    <div className="card-footer text-body-secondary border-0" style={{ backgroundColor: "white" }}>
                        <hr />

                        <div className='row' >

                            <div className='col-7' style={{ display: "flex", alignItems: "center" }}>
                                <div style={{ height: "45px", width: "45px" }}>
                                    <img src='../sliderfooter4.jpg' className='img-fluid rounded' ></img>
                                </div>
                                <span className='ms-1' style={{ color: "black" }}>Frances Guerrero</span>
                            </div>

                            <div className='col-5' style={{ display: "flex", alignItems: "center", justifyContent: "end" }}>
                                <span style={{ color: "#0CBC87", fontWeight: "bold", fontSize: "25px" }}>$200</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SwiperSlide>

        </Swiper>


    </div >
        </div >
    </>
    );
};