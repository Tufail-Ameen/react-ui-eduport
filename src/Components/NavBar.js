import { faCircleQuestion, faMoon, faSun, faUser } from '@fortawesome/free-regular-svg-icons'
import { faChevronDown, faCircleHalfStroke, faCloudArrowDown, faGear, faLifeRing, faNoteSticky, faPowerOff, faPuzzlePiece, faRectangleList, faToggleOff, } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { getByDisplayValue } from '@testing-library/react'
import Dropdown from 'react-bootstrap/Dropdown';
import React, { useState } from 'react'

export default function NavBar() {
    const [showBox, setShowBox] = useState(false);
    const [idsLight, setIdsLight] = useState();
    const [development, setdevelopment] = useState();    // id store



    const openloginBox = () => {
        setShowBox(!showBox);
    }

    const handellightbtn = (id) => {
        setIdsLight(id);
    }

    const handelNewList = (id) => {
        setdevelopment(id);
    }

    return (
        <>
            <nav className="navbar navbar-expand-lg bg-white pt-4">
                <div className="container-fluid">

                    {/* Logo and Category */}
                    <div className='col-3'>
                        <div className='row' >
                            {/* Image */}
                            <div className='col-6 mt-3 px-5'>
                                <div className='navbarimage '>
                                    <img src="../navBar1.svg" className="img-fluid text-centre" alt="Image Not Found" />
                                </div>
                            </div>


                            {/* Category */}
                            <div className='col-6 px-5 pt-2'>
                                <div className="collapse navbar-collapse " id="navbarSupportedContent">
                                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 categorysetting">
                                        <li className="nav-item dropdown">
                                            <a className="nav-link dropdown-toggle megamenu px-3 categoryColor hoverhandel" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                <img className='pt-0 px-1' src='../menu.svg' ></img>
                                                <span className=''>Category</span>
                                            </a>
                                            <ul className="dropdown-menu py-4 p-3 border-0 shadow-lg" >

                                                <div onMouseEnter={() => handelNewList("six")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                                    <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                        <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Development</a></li>
                                                        <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                                    </div>
                                                    <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listside rounded" style={development === "six" ? { display: "block" } : { display: "none" }} >
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Web Development</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Data Science</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Mobile Development</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Programming Languages</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Software Testing</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Software Engineering</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Software Development Tools</a></li>
                                                    </ul>
                                                </div>


                                                <li><a className="dropdown-item greycolor licolor pe-1" style={{ fontWeight: "600" }} href="#">Design</a></li>


                                                <div onMouseEnter={() => handelNewList("seven")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                                    <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                        <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Marketing</a></li>
                                                        <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                                    </div>
                                                    <ul className="dropdown-menu2 py-4 p-3 border-0 shadow-lg listside rounded" style={development === "seven" ? { display: "block" } : { display: "none" }} >
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Market Research</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Advertising</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Consumer Behavior</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Digital Marketing</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Marketing Ethics</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Social Media Marketing</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Advertising</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Decision Science</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">SEO</a></li>
                                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Business Marketing</a></li>
                                                    </ul>
                                                </div>

                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Music</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Lifestyle</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">IT & software</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Personal development</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Health & fitness</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Teaching</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Math & logic</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Social science</a></li>
                                                <Dropdown.Divider />
                                                <li> <a className="dropdown-item greycolor rounded border" style={{ fontWeight: "600", backgroundColor: "#066ac91a", color: "#066ac9" }} href="#">View all categories</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-6 px-5'>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                {/* Demos */}
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle finish megamenu px-3" href="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <span style={{ color: "#066ac9" }}>Demos</span>
                                        <span className='ms-1' style={{ color: "#066ac9" }}><FontAwesomeIcon icon={faChevronDown} size="2xs" /></span>
                                    </a>

                                    <ul className="dropdown-menu border-0 shadow-lg py-4 p-3" >
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Default</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Education</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Academy</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Course</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home University</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Kindergarten</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Landing</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Tutor</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home School</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Abroad</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Home Workshop</a></li>
                                    </ul>
                                </li>

                                {/* Pages */}
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle finish megamenu px-3" href="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <span>Pages</span>
                                        <span className='ms-1'><FontAwesomeIcon icon={faChevronDown} size="2xs" /></span>
                                    </a>
                                    <ul className="dropdown-menu py-4 border-0 shadow-lg p-3">

                                        <div onMouseEnter={() => handelNewList("eight")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Course</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "eight" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Categories</a></li>
                                                <Dropdown.Divider />
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Grid Classic</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Grid Minimal</a></li>
                                                <Dropdown.Divider />
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course List Classic</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course List Minimal</a></li>
                                                <Dropdown.Divider />
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Detail Classic</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Detail Minimal</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Detail Advance</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Detail Module</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Full Screen Video</a></li>

                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("nine")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">About</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "nine" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">About Us</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Contact Us</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Blog Grid</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Blog Masonry</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Blog Detail</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Pricing</a></li>
                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("ten")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Hero Banner</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "ten" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Hero Form</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Hero Vector</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Coming soon....</a></li>
                                            </ul>
                                        </div>

                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Instructor List</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Instructor Single</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Become an Instructor</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Abroad Single</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Workshop Detail</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Event Detail</a></li>

                                        <div onMouseEnter={() => handelNewList("eleven")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Shop</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "eleven" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Shop grid</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Product detail</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Cart</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Checkout</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Empty Cart</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Wishlist</a></li>
                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("twelve")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Help</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "twelve" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Help Center</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Help Center Single</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">FAQs</a></li>
                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("thirteen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Authentication</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "thirteen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Sign In</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Sign Up</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Forget Password</a></li>
                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("fourteen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Form</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "fourteen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Request a Demo</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Book a Class</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Free Address</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Admission Form</a></li>
                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("fifteen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Specialty</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsidepages rounded" style={development === "fifteen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Error 404</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Coming Soon</a></li>

                                            </ul>
                                        </div>
                                    </ul>
                                </li>

                                {/* Accounts */}
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle finish megamenu px-3" href="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <span>Accounts</span>
                                        <span className='ms-1'><FontAwesomeIcon icon={faChevronDown} size="2xs" /></span>
                                    </a>
                                    <ul className="dropdown-menu py-4 border-0 shadow-lg p-3">

                                        <div onMouseEnter={() => handelNewList("sixteen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Instructor</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsideAccounts rounded" style={development === "sixteen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dashboard</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Courses</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Create Course</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course Added</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Quiz</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Earnings</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Students</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Orders</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Reviews</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Payout</a></li>

                                            </ul>
                                        </div>

                                        <div onMouseEnter={() => handelNewList("seventeen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Student</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsideAccounts rounded" style={development === "seventeen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dashboard</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">My Subscriptions</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Courses</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Course resume</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Quiz</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Payment Info</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Wishlist</a></li>

                                            </ul>
                                        </div>

                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Admin</a></li>
                                        <li><hr className="dropdown-divider" /></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Edit Profile</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Settings</a></li>
                                        <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Delete Profile</a></li>
                                        <li><hr className="dropdown-divider" /></li>

                                        <div onMouseEnter={() => handelNewList("eighteen")} onMouseLeave={() => setTimeout(() => handelNewList("Zerox"), 100000)}>
                                            <div className='licolor pe-1' style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >
                                                <li><a className="dropdown-item greycolor " style={{ fontWeight: "600" }} href="#">Dropdown levels</a></li>
                                                <span className=''><i class="fa-solid fa-ellipsis"></i></span>
                                            </div>
                                            <ul className="dropdown-menu2 border p-3 border-0 shadow-lg listsideAccounts rounded" style={development === "eighteen" ? { display: "block" } : { display: "none" }} >
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dropdown (end)</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dropdown item</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dropdown (start)</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Dropdown item</a></li>
                                            </ul>
                                        </div>
                                    </ul>
                                </li>

                                {/* Megamenu */}
                                <li className="nav-item dropdown maga_menu">
                                    <a className="nav-link dropdown-toggle finish megamenu px-3" href="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <span>Megamenu</span>
                                        <span className='ms-1'><FontAwesomeIcon icon={faChevronDown} size="2xs" /></span>
                                    </a>
                                    <ul className="dropdown-menu mt-4 border-0 shadow-lg" >
                                        <div className='row' >
                                            <div className='col-6 ps-4' >
                                                <div style={{ fontWeight: "bold" }}>Get stared</div>
                                                <hr />

                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Market research</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Advertising</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Consumer behavior</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Digital marketing</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Marketing ethics</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Social media marketing</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Public relations</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Advertising</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Decision science</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">SEO</a></li>
                                                <li><a className="dropdown-item greycolor licolor" style={{ fontWeight: "600" }} href="#">Business marketing</a></li>
                                            </div>

                                            <div className='col-6' >
                                                <div style={{ fontWeight: "bold" }}>Degree</div>
                                                <hr />

                                                <div className='row mt-5' >
                                                    <div className='col-11 licolor py-2 px-4' >
                                                        <h6 className='mt-3' style={{ fontWeight: "bold", lineHeight: "0px" }}>Contact managment</h6>
                                                        <p className='greycolor' style={{ fontSize: "14px" }}>Speedily say has suitable disposal add boy. On forth doubt miles of child.</p>
                                                    </div>

                                                </div>

                                                <div className='row' >
                                                    <div className='col-11 licolor py-2 px-4' >
                                                        <h6 className='mt-3' style={{ fontWeight: "bold", lineHeight: "0px" }}>Sales pipeline</h6>
                                                        <p className='greycolor' style={{ fontSize: "14px" }}>Speedily say has suitable disposal add boy. On forth doubt miles of child.</p>
                                                    </div>
                                                </div>

                                                <div className='row' >
                                                    <div className='col-11 licolor py-2 px-4' >
                                                        <h6 className='mt-3' style={{ fontWeight: "bold", lineHeight: "0px" }}>Security & Permission</h6>
                                                        <p className='greycolor' style={{ fontSize: "14px" }}>Speedily say has suitable disposal add boy. On forth doubt miles of child.</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='row'>
                                                <div className='col-6 ps-4 mt-3' >
                                                    <div style={{ fontWeight: "bold" }}>Certificate</div>
                                                    <hr />

                                                    {/* Google */}
                                                    <div className='row ms-1' >
                                                        <div className='col-1 p-0' >
                                                            <div style={{ height: "40px", width: "40px" }}>
                                                                <img src='../Google.svg' className='img-fluid'></img> </div>
                                                        </div>
                                                        <div className='col-11 p-0 ps-2' >
                                                            <h6 className='' style={{ lineHeight: "12px" }}>Google SEO certificate</h6>
                                                            <div className='greycolor' style={{ lineHeight: "12px", fontWeight: "500" }}>No prerequisites</div>
                                                        </div>
                                                    </div>

                                                    {/* Linked in */}
                                                    <div className='row ms-1 mt-4' >
                                                        <div className='col-1 p-0' >
                                                            <div style={{ height: "40px", width: "40px" }}>
                                                                <img src='../Linked in.svg' className='img-fluid'></img> </div>
                                                        </div>
                                                        <div className='col-11 p-0  ps-2' >
                                                            <h6 className='' style={{ lineHeight: "12px" }}>Business Development Executive (BDE)</h6>
                                                            <div className='greycolor' style={{ lineHeight: "12px", fontWeight: "500" }}>No prerequisites</div>
                                                        </div>
                                                    </div>

                                                    {/* Facebook */}
                                                    <div className='row ms-1 mt-4' >
                                                        <div className='col-1 p-0' >
                                                            <div style={{ height: "40px", width: "40px" }}>
                                                                <img src='../facebook.svg' className='img-fluid'></img> </div>
                                                        </div>
                                                        <div className='col-11 p-0  ps-2' >
                                                            <h6 className='' style={{ lineHeight: "12px" }}>Facebook social media marketing</h6>
                                                            <div className='greycolor' style={{ lineHeight: "12px", fontWeight: "500" }}>Expert advice</div>
                                                        </div>
                                                    </div>

                                                    {/* Graphic Design */}
                                                    <div className='row ms-1 mt-4' >
                                                        <div className='col-1 p-0' >
                                                            <div style={{ height: "40px", width: "40px" }}>
                                                                <img src='../dribbble.svg' className='img-fluid'></img> </div>
                                                        </div>
                                                        <div className='col-11 p-0 ps-2' >
                                                            <h6 className='' style={{ lineHeight: "12px" }}>Creative graphics design</h6>
                                                            <div className='greycolor' style={{ lineHeight: "12px", fontWeight: "500" }}>No prerequisites</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className='col-6 mt-3' >
                                                    <div style={{ fontWeight: "bold" }}>Download Eduport</div>
                                                    <hr />

                                                    <div className='row' >
                                                        <div className='col-6' >
                                                            <img src='../Download Eduport.svg'></img>
                                                        </div>
                                                        <div className='col-6' ></div>
                                                    </div>

                                                    <div className='row m-0 p-0 mt-2' style={{ display: "flex", justifyContent: "center" }} >
                                                        <div className='col-3 p-0'>
                                                            <img src='../Footerimg1.svg' className='img-fluid'></img>
                                                        </div>
                                                        <div className='col-3 p-0' >
                                                            <img src='../Footerimg2.svg' className='img-fluid'></img>
                                                        </div>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>
                                    </ul>

                                </li>

                                {/* Three Dots */}
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle finish megamenu px-3" href="" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <span><i class="fa-solid fa-ellipsis"></i></span>
                                        <span className='ms-1'><FontAwesomeIcon icon={faChevronDown} size="2xs" /></span>
                                    </a>
                                    <ul className="dropdown-menu px-3 py-4 border-0 shadow-lg">

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: '#f7c32e' }}><FontAwesomeIcon icon={faLifeRing} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">Support</a> </span>
                                        </li>

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: 'red' }}><FontAwesomeIcon icon={faRectangleList} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">Documentation</a> </span>
                                        </li>

                                        <li><hr className="dropdown-divider" /></li>

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: 'skyblue' }}><FontAwesomeIcon icon={faToggleOff} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">RTL demo</a> </span>
                                        </li>

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: '#32a852' }}><FontAwesomeIcon icon={faCloudArrowDown} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">Buy Eduport!</a> </span>
                                        </li>


                                        <li><hr className="dropdown-divider" /></li>

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: '#fc801b' }}><FontAwesomeIcon icon={faPuzzlePiece} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">Components</a> </span>
                                        </li>

                                        <li className='licolor' style={{ display: "flex" }}>
                                            <span className='pt-1' style={{ color: '#6b43c4' }}><FontAwesomeIcon icon={faNoteSticky} /></span>
                                            <span className=''><a style={{ fontSize: "17px" }} className="dropdown-item greycolor ps-2" href="#">Snippets</a> </span>
                                        </li>

                                    </ul>
                                </li>

                            </ul>
                        </div>
                    </div>

                    {/* Log in Box */}
                    <div className='col-3'>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <form className="d-flex searchBorder" role="search">
                                <input className="form-control me-2 border-0" type="search" placeholder="Search" aria-label="Search" style={{ boxShadow: "none" }} />
                                <i className="fa-solid fa-magnifying-glass pt-2 px-2" ></i>
                            </form>

                            <div className='searchimahesetting mx-3' role="button" data-bs-toggle="dropdown" aria-expanded="false" >
                                <img onClick={() => openloginBox()} src='../navbar2.jpg' className='img-fluid searchimg' />
                            </div>

                            <ul className="dropdown-menu border-0 shadow-lg" style={{ position: "absolute", left: "75vw" }}>
                                <li className="dropdown-item greycolor" style={{ display: "flex" }}>
                                    <div className='searchimahesetting p-0'>
                                        <img src='../navbar2.jpg' className='img-fluid searchimg' />
                                    </div>

                                    <div className='ps-0 pt-2 ms-2'  >
                                        <h6 className='' style={{ lineHeight: "0px" }}>Lori Ferguson</h6>
                                        <span className='greycolor' >example@gmail.com</span>
                                    </div>

                                </li>

                                <Dropdown.Divider />

                                <li className='mx-3 mt-2 p-1 licolor' style={{ display: "flex" }}>
                                    <FontAwesomeIcon icon={faUser} className='mt-1' />
                                    <div className='greycolor mx-3' style={{ fontWeight: "500" }} >Edit Profile</div>
                                </li>

                                <li className='mx-3 mt-2 p-1 licolor' style={{ display: "flex" }}>
                                    <FontAwesomeIcon icon={faGear} className='mt-1' />
                                    <div className='greycolor mx-3' style={{ fontWeight: "500" }} >Account Settings</div>
                                </li>

                                <li className='mx-3 mt-2 p-1 licolor' style={{ display: "flex" }}>
                                    <FontAwesomeIcon icon={faCircleQuestion} className='mt-1' />
                                    <div className='greycolor mx-3' style={{ fontWeight: "500" }} >Help</div>
                                </li>

                                <li className='mx-3 mt-2 p-1 signOut' style={{ display: "flex" }}>
                                    <FontAwesomeIcon icon={faPowerOff} className='mt-1' />
                                    <div className='greycolor mx-3' style={{ fontWeight: "500" }} >Sign Out</div>
                                </li>

                                <Dropdown.Divider />

                                <li className='mx-3 mt-2 py-2' style={{ display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#F5F7F9" }}>

                                    <div className='py-1 px-2' id='one' onClick={() => handellightbtn("one")} style={idsLight == "one" ? { backgroundColor: "white", borderRadius: "5px" } : { backgroundColor: "#F5F7F9" }}>
                                        <span className=''>
                                            <FontAwesomeIcon icon={faSun} />
                                        </span>
                                        <span className=''>Light</span>
                                    </div>

                                    <div className='col-3 m-0 p-0 mx-2 darkAuto py-1 px-2' id='two' onClick={() => handellightbtn("two")} style={idsLight == "two" ? { backgroundColor: "white", borderRadius: "5px" } : { backgroundColor: "#F5F7F9" }}>
                                        <span className=''>
                                            <FontAwesomeIcon icon={faMoon} />
                                        </span>
                                        <span className=''>Dark</span>
                                    </div>

                                    <div className='darkAuto py-1 px-2' id='three' onClick={() => handellightbtn("three")} style={idsLight == "three" ? { backgroundColor: "white", borderRadius: "5px" } : { backgroundColor: "#F5F7F9" }}>
                                        <span className=''>
                                            <FontAwesomeIcon icon={faCircleHalfStroke} />
                                        </span>
                                        <span className=''>Auto</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div >
            </nav >
        </>
    )
}