import landMark from "./assets/landmark.jpg"

function Display(){


    return(
        <div className="display">
            <div className="main-text">
                <p className = "mem-trip">Make your every trip memorable</p>
                <p className = "travel-plan">Plan and get inspiration <br /> from our most affordable travel <br /> plans to have a memorable time</p>
                <button className = "get-started">Get started</button>
            </div>

            <div className="landmark"> 
                <img src = {landMark} alt="landmark" />
            </div>
        </div>
    )
}

export default Display