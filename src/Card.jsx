

function Card({picture, location, price}){


    return(
    <>
        <section>
                    <div className="card">
                        <img className="picture" src= {picture} alt="" />
 
                        <div className = "location">  
                            <p className="visit">{location}</p>
                            <p className="stars"><img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                            </p>
                        </div>

                        <div className = "price">
                            <p>{price}</p>
                            <button>Book Now</button>
                        </div>

                       <div className = "end">
                            <img src="src/assets/logo.png" alt="" />
                            <p>Soar far</p>
                        </div>
                    </div>
            </section>
    </>
    );
}

const destination = [
    {
        location: "Malta",
        picture: "src/assets/Frame 8.jpg",
        price: "$850"
    }
]
export default Card;