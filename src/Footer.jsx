import xLogo from "./assets/X.png";
import igLogo from "./assets/IG.png";
function Footer(){

    const service = ["Flight", "Hotel", "Visa", "Deals", "Rent"];
    const account = ["Affiliates", "My account"];

    const serviceItem = service.map(item => <li>{item}</li>)
    const accountItem = account.map(item => <li>{item}</li>)


    return(
        <div className="footer">
            <div className="service-account">

                <div className="service">
                    <h4>Services</h4>
                    <ul>
                        {serviceItem}
                    </ul>
                </div>

                <div className="account">
                    <h4>Account</h4>
                    <ul>
                        {accountItem}
                    </ul>
                </div>

            </div>

            <div className="socials">
                <div className="icons">
                    <img src={xLogo} alt="" />
                    <img src={igLogo}alt="" />
                </div>

                <p>Soar_Far_inc</p>
            </div>
        </div>
    );
}

export default Footer;