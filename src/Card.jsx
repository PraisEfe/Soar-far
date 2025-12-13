import fullStar from "./assets/Star.png";
import halfStar from "./assets/Half-star.png";
import emptyStar from "./assets/Empty-star.png"

function Card({picture, location, price, starRating }){


    return(
    <>
        <section>
                    <div className="card">
                        <img className="picture" src= {picture} alt="" />
 
                        <div className = "location">  
                            <p className="visit">{location}</p>
                            <p className="stars">
                                {Array.from({ length: 5}, (_, i) => {
                                    if(starRating >= i + 1) {
                                        return <img key = {i} src = {fullStar} alt = "full star"/>
                                    } else if (starRating >= i + 0.5) {
                                        return( 
                                            <img key = {i} src = {halfStar} alt = "half star" />
                                        );
                                    } else {
                                        return <img key = {i} src = {emptyStar} alt = "empty star" />
                                    }
                                })}

                                {/* <img src={fullStar} alt="star" />
                                <img src= {fullStar}alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" />
                                <img src="src/assets/Star.png" alt="star" /> */}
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