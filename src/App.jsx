import Component from './Nav.jsx';
import Display from './Display.jsx';
import Header from './RouletteHead.jsx'
import Card from './Card.jsx';
import { destination } from './Data.jsx';
import SeeMore from './CardLink.jsx';
import Vehicle from './Vehicle.jsx';
import Subscribe from './Subscribe.jsx';
import Footer from './Footer.jsx';

function App() {

  return (
    <>
      <Component/>
      <Display/>
      <Header heading = "Trending"/>
      <div className="roulette">
        {destination.map((pic, index) => (
          <Card
            key = {index}
            price = {pic.price}
            location={pic.location}
            picture = {pic.picture}
          />
        ))}
      </div>
      <SeeMore/>

       <Header heading = "Available Destinations"/>
       <div 
       className="roulette">
        {destination.map((pic, index) => (
          <Card
            key = {index}
            price = {pic.price}
            location={pic.location}
            picture = {pic.picture}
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
