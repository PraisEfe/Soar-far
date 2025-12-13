import leftButton from "./assets/left.jpg";
import rightButton from "./assets/right.png";

export default function Header({leftScroll, rightScroll, ...props}){

    return(
        <div>
         <section className="card-section">
            <div className="card-heading">
                <h1 className = "header">{props.heading}</h1>
                <div className="nav-buttons">
                    <button className="left-click" onClick = {leftScroll} >
                        <img src= {leftButton} alt="left button" />
                    </button>
                    <button className= "right-click" onClick = {rightScroll}>
                        <img src= {rightButton} alt="right button" />
                    </button>
                </div>
            </div>
            </section>
        </div>
    )
}
