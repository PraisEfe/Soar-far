import vehicle from "./assets/Car.jpg";

function Vehicle(){
    return(
        <div className="rent-vehicle">
            <img src= {vehicle} alt="car"/>

            <div className="rent-now">
                <p className="ease">Rent a Vehicle with ease at any location</p>
                <p className="available">Available for customers only</p>
                <button>Rent now</button>
            </div>
        </div>
    );
}

export default Vehicle