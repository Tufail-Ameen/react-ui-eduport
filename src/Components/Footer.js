import React from 'react'

export default function Footer() {
    return (
        <>
            <div className='container' >
                <div className='row m-0 p-0'>
                    {/* <div className='col-1' ></div> */}

                    {/* Eduport */}
                    <div className='col-3 p-0 py-3' >
                        <div className='py-2' style={{ width: "180px" }}>
                            <img src='../navBar1.svg' className='img-fluid' ></img>
                        </div>
                        <p style={{ color: "#747579" }}>Eduport education theme, built specifically for the education centers which is dedicated to teaching and involve learners.</p>
                        <div className='row m-0 p-0' >
                            <div className='col-1 p-1' style={{ color: "#3b5998", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "-10px 0px 80px #3b5998", borderRadius: "2px" }}>
                                <i className="fa-brands fa-facebook-f"></i>
                            </div>
                            <div className='col-1 p-1 mx-2 ps' style={{ color: "#cc508a", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "0px 0px 80px #3b5998", borderRadius: "2px" }}>
                                <i className="fa-brands fa-instagram"></i>
                            </div>
                            <div className='col-1 p-1 mx-2' style={{ color: "#1DA1F2", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "0px 0px 80px #3b5998", borderRadius: "2px" }}>
                                <i className="fa-brands fa-twitter"></i>
                            </div>
                            <div className='col-1 p-1' style={{ color: "#0072b1", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "10px 0px 80px #3b5998", borderRadius: "2px" }}>
                                <i className="fa-brands fa-linkedin-in"></i>
                            </div>
                        </div>
                    </div>

                    {/* Company */}
                    <div className='col-2 py-3' >
                        <div className='mt-1 mb-3 ' style={{ fontWeight: "bold", fontSize: "22px" }}>Company</div>
                        <div className='mt-1 greycolor '>About us</div>
                        <div className='mt-1 greycolor '> Contact us</div>
                        <div className='mt-1 greycolor '>News and Blogs</div>
                        <div className='mt-1 greycolor '>Library</div>
                        <div className='mt-1 greycolor '>Career</div>

                    </div>

                    {/* Community */}
                    <div className='col-2 py-3' >
                        <div className='mt-1 mb-3 ' style={{ fontWeight: "bold", fontSize: "22px" }}>Community</div>
                        <div className='mt-1 greycolor'>Documentation</div>
                        <div className='mt-1 greycolor'>Faq</div>
                        <div className='mt-1 greycolor'>Forum</div>
                        <div className='mt-1 greycolor'>Sitemap</div>
                    </div>

                    {/* Teaching  */}
                    <div className='col-2 py-3' >
                        <div className='mt-1 mb-3 ' style={{ fontWeight: "bold", fontSize: "22px" }}>Teaching</div>
                        <div className='mt-1 greycolor '>Become a teacher</div>
                        <div className='mt-1 greycolor '>How to guide</div>
                        <div className='mt-1 greycolor '>Terms & Conditions</div>
                    </div>

                    {/* Contact  */}
                    <div className='col-3 p-0 py-3' >
                        <div className='mt-1 mb-3 ' style={{ fontWeight: "bold", fontSize: "22px" }}>Contact</div>
                        <div className='mt-1 greycolor'>Toll free: <span style={{ color: "black" }}> +1234 568 963 </span> <br />
                            (9:AM to 8:PM IST)</div>
                        <div className='mt-1 greycolor'>Email: <span style={{ color: "black" }}>example@gmail.com </span></div>

                        {/* Images */}
                        <div className='row m-0 p-0 mt-2' >
                            <div className='col-5 p-0 border'>
                                <img src='../Footerimg1.svg' className='img-fluid'></img>
                            </div>
                            <div className='col-5 p-0 border' >
                                <img src='../Footerimg2.svg' className='img-fluid'></img>
                            </div>

                        </div>
                    </div>

                    <hr />
                </div>

                {/* Footer */}
                <div className='row py-3' >
                    <div className='col-4' >
                        <p className='greycolor'>Copyrights ©2023 Eduport. Build by Webestica</p>
                    </div>
                    <div className='col-2'></div>
                    <div className='col-6'>
                        <div className='row' >
                            <div className='col-6 text-end' >
                                <span className='greycolor'><i className="fa-solid fa-globe"></i></span>
                                <span className='ms-1 greycolor me-1'>Language</span>
                                <span className='greycolor'><i className="fa-solid fa-angle-up"></i></span>
                            </div>
                            <div className='col-3 text-end greycolor' >Terms of use</div>
                            <div className='col-3 text-end greycolor' >Privacy policy</div>

                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}
