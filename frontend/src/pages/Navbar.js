import React from 'react';
import { useNavigate } from 'react-router-dom'
import "../pages/home/Hero.css";


function Navbar() {
        const router = useNavigate();
    return (
        <nav class="navbar  navbar-expand-sm sticky-top border-bottom navmain">
            <div class="container-fluid navmain2">
                <a class="navbar-brand p-2 fw-bold fs-1 text-primary" href="/">Gatherly</a>
                <button class="navbar-toggler toggler2" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="row collapse navbar-collapse nav-links navmain3" id="navbarNavDropdown">
                    <div className='col-4 d-flex justify-content-around navmain3'>
                        <ul class="navbar-nav">
                            <div className='d-flex'>
                                <li class="nav-item dropdown p-2">
                                    <a class="nav-link dropdown-toggle text-black fw-semibold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Products
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="#">Action</a></li>
                                        <li><a class="dropdown-item" href="#">Another action</a></li>
                                        <li><a class="dropdown-item" href="#">Something else here</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item dropdown p-2 ">
                                    <a class="nav-link dropdown-toggle text-black fw-semibold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <i class="fa-brands fa-openai"></i> AI
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="#">Action</a></li>
                                        <li><a class="dropdown-item" href="#">Another action</a></li>
                                        <li><a class="dropdown-item" href="#">Something else here</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item dropdown p-2 ">
                                    <a class="nav-link dropdown-toggle fw-semibold text-black" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Solutions
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="#">Action</a></li>
                                        <li><a class="dropdown-item" href="#">Another action</a></li>
                                        <li><a class="dropdown-item" href="#">Something else here</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item p-2 ">
                                    <a class="nav-link active fw-semibold" aria-current="page" href="#">Pricing</a>
                                </li>
                            </div>
                        </ul>
                    </div>
                    <div className='col-8 navmain4'>
                        <ul class="navbar-nav">
                            <div className='d-flex navright'>
                                <li class="nav-item p-2">
                                    <a class="nav-link text-black fw-semibold" href="#"><i class="fa-brands fa-sistrix"></i></a>
                                </li>
                                <li class="nav-item p-2">
                                    <a class="nav-link text-black fw-semibold" href="#"><i class="fa-solid fa-globe"></i></a>
                                </li>
                                <li class="nav-item dropdown p-2">
                                    <a class="nav-link dropdown-toggle text-black fw-semibold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Meet
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="#">Action</a></li>
                                        <li><a class="dropdown-item" href="#">Another action</a></li>
                                        <li><a class="dropdown-item" href="#">Something else here</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item p-2">
                                    <a class="nav-link active fw-semibold" aria-current="page" href="#">Sign In</a>
                                </li>
                                <li class="nav-item p-2">
                                    <a class="nav-link active fw-semibold" aria-current="page" href="#">Support</a>
                                </li>
                                <li class="nav-item p-2">
                                    <p onClick={() => {
                                        router("/aljk23")
                                    }}><button type="button" class="btn btn-secondary fw-semibold text-black" style={{ background: "#E6F0FF" }}>Join as Guest</button></p>
                                </li>
                                <li class="nav-item p-2">
                                    <p onClick={() => {
                                        router("/auth")
                                    }}><button type="button" class="btn fw-semibold btn-primary">Sign Up Free</button></p>
                                </li>
                            </div>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;