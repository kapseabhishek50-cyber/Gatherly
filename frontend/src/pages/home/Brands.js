import "./rating.css";
import "./Hero.css";



function Brands() {
    return (
        <div className="container mt-5 brand-rating">
            <div className="row text-center">
                <h4 className="mt-5 fw-bolder">Trusted by millions. Built for you.</h4>
            </div>
            <div className="row p-3 d-flex align-items-start">
                <img src='co.jpg' alt='Logo' style={{ width: "20%" }} />
                <img src='wm.jpg' alt='Logo' style={{ width: "20%" }} />
                <img src='wn.jpg' alt='Logo' style={{ width: "20%" }} />
                <img src='nt.jpg' alt='Logo' style={{ width: "20%" }} />
                <img src='exm.jpg' alt='Logo' style={{ width: "20%" }} />
            </div>
            <div className="row p-5 d-flex justify-content-around ">
                <div class="card col-4 ratings">
                    <div class="card-body">
                        <h2 class="card-title fw-bold">4.5/5</h2>
                        <p class="starability-result" data-rating="4"></p>
                        <p className="text-muted">out of 7.9k+ reviews</p>
                        <img src="gartner-logo.svg"/>
                    </div>
                </div>
                <div class="card col-4 ratings">
                    <div class="card-body ">
                        <h2 class="card-title fw-bold">4.6/5</h2>
                        <p class="starability-result" data-rating="4"></p>
                        <p className="text-muted">out of 54.9k+ reviews</p>
                        <img src="G2-logo.svg"/>
                    </div>
                </div>
                <div class="card col-4 ratings">
                    <div class="card-body">
                        <h2 class="card-title fw-bold">8.5/10</h2>
                        <p class="starability-result" data-rating="5"></p>
                        <p className="text-muted">out of 5.8k+ reviews</p>
                        <img src="TR-logo.svg"/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Brands;