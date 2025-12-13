

export default function Header({leftScroll, rightScroll, ...props}){

    return(
        <div>
         <section className="card-section">
            <div className="card-heading">
                <h1 className = "header">{props.heading}</h1>
                <div className="nav-buttons">
                    <button className="left-click" onClick = {leftScroll} >
                        <img src="src/assets/left.jpg" alt="" />
                    </button>
                    <button className= "right-click" onClick = {rightScroll}>
                        <img src="src/assets/right.png" alt="" />
                    </button>
                </div>
            </div>
            </section>
        </div>
    )
}
