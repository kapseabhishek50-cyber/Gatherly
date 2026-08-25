import "./Hero.css";
import { Link, useNavigate } from 'react-router-dom';


export function Hero() {
    const router = useNavigate();
    return (
        <div className="container p-5">
            <div className="row text-center">
                <h1 className="fw-bold heroSec">Find out what's possible</h1>
                <h1 className="fw-bold heroSec">when work connects</h1>
                <p className="fs-5 fw-bolder text-white p-3">Bridge the gap between talking and doing with the AI-first work platform built for you.</p>
                <div className="mb-5 herobtn d-flex">
                    <Link to="/auth"><button type="button" class="btn px-3 btn-dark fw-semibold btn-primary btnprimary" id="subherobtn1">Get Started</button></Link>
                    <p onClick={() => {
                        router("/aljk23")
                    }}><button type="button" class="btn btn-light px-3 fw-semibold" id="subherobtn2">Join as Guest</button></p>
                </div>
            </div>
                <div class="row  row-cols-1 row-cols-md-3 d-flex justify-content-center mt-3">
                    <div class="col hero-Cards">
                        <div class="card sub-card">
                            <img src="1.png" class="card-img-top" alt="..."/>
                        </div>
                    </div>
                    <div class="col hero-Cards">
                        <div class="card sub-card">
                            <img src="2.png" class="card-img-top" alt="..."/>

                        </div>
                    </div>
                    <div class="col hero-Cards">
                        <div class="card sub-card">
                            <img src="3.png" class="card-img-top" alt="..."/>

                        </div>
                    </div>
                    <div class="col hero-Cards">
                        <div class="card sub-card">
                            <img src="4.png" class="card-img-top" alt="..."/>

                        </div>
                    </div>
                </div>
        </div>
    );
}

export default Hero;