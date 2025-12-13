import Component from './Nav.jsx';
import Display from './Display.jsx';
import Header from './RouletteHead.jsx'
import Card from './Card.jsx';
import { destination } from './Data.jsx';
import SeeMore from './CardLink.jsx';
import Vehicle from './Vehicle.jsx';
import Subscribe from './Subscribe.jsx';
import Footer from './Footer.jsx';
import { useRef } from "react";

function App(scroll) {

  const scrollRef = useRef(null);

  function scrollLeft() {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  }

   function scrollRight() {
    console.log("clicked");
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  }

  const scrollRef2 = useRef(null);

  function scrollLeft2() {
    if (scrollRef2.current) {
      scrollRef2.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  }

   function scrollRight2() {
    console.log("clicked");
    if (scrollRef2.current) {
      scrollRef2.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  }


  return (
    <>
      <Component/>
      <Display/>
      <Header
        heading = "Trending"
        rightScroll={scrollRight}
        leftScroll={scrollLeft}
      />
      <div className="roulette" ref = {scrollRef}>
        {destination.map((pic, index) => (
          <Card
            key = {index}
            price = {pic.price}
            location={pic.location}
            picture = {pic.picture}
            starRating = {pic.starRating}
          />
        ))}
      </div>
      <SeeMore/>

       <Header 
       heading = "Available Destinations"
       rightScroll = {scrollRight2}
       leftScroll = {scrollLeft2}
       />
       <div 
       className="roulette" ref = {scrollRef2}>
        {destination.map((pic, index) => (
          <Card
            key = {index}
            price = {pic.price}
            location={pic.location}
            picture = {pic.picture}
            starRating = {pic.starRating}
          />
        ))}
      </div>
       <SeeMore/>
       <Vehicle/>
       <Subscribe/>
       <Footer/>
    </>
  )
}

export default App
