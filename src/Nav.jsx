import logo from "./assets/logo.png";
function Component(){

    const nav = ["Product", "Features", "Pricing", "Company"];
    const navItem = nav.map(item => <li><a href="#">{item}</a></li>)

    return(
        <div className="navbar"> 
            <div className="logo">
                <img src= {logo}alt="logo" />
                <p>Soar-far</p>
             </div>

                <ul className="nav-items">
                    {navItem}
                </ul>

                <div className="register">
                    <button className="login">Login</button>
                    <button className = "sign-up">Sign up</button>
                </div>
        </div>
    )
}

export default Component;