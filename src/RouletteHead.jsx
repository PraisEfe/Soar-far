import React, {useState, useEffect, useRef} from 'react'
import Card from './Card.jsx';

function Header(props){


    const scrollRef = useRef(null);

    function scrollLeft(){
        scrollRef.current.scrollBy({
            left: -300,
            behaviour: "smooth",
        });
    }
    
    function scrollRight(){
        scrollRef.current.scrollBy({
            right : 300,
            behaviour: "smooth",
        });
    }
    

    return(
        <div>
         <section className="card-section" ref = {scrollRef}>
            <div className="card-heading">
                <h1 className = "header">{props.heading}</h1>
                <div className="nav-buttons">
                    <button className="left-click" onClick = {scrollLeft} ><img src="src/assets/left.jpg" alt="" /></button>
                    <button className= "right-click" onClick = {scrollRight}><img src="src/assets/right.png" alt="" /></button>
                </div>
            </div>
            </section>
        </div>
    )
}

export default Header;