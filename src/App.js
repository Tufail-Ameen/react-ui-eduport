import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap';
import "./App.css";
import NavBar from './Components/NavBar';
import LimitLss from './Components/LimitLess';
import WebDesign from './Components/WebDesign';
import Instructor from './Components/Instructor.js';
import Trending from './Components/Trending';
import ValuableFeedback from './Components/ValuableFeedback';
import Footer from './Components/Footer';
import Development from './Components/Development';
import Graphicdesign from './Graphicdesign';
import Marketing from './Marketing';
import Finance from './Finance';



export default function App() {
  return (
    <>
      <NavBar />
      <LimitLss />

      {/* <WebDesign></WebDesign>
      <Development></Development>
      <Graphicdesign></Graphicdesign>
      <Marketing></Marketing>
      <Finance></Finance> */}

      <Instructor></Instructor>
      <Trending></Trending>
      <ValuableFeedback></ValuableFeedback>
      <Footer></Footer>
    </>
  )
}
