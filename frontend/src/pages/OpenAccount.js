import "./home/Hero.css";


function OpenAccount() {
    return ( 
        <div className="container mt-5 mb-5 p-5">
            <div className="row text-center">
                <h1 className="fw-bolder open-account-text" >See what <span className="text-primary">Gatherly</span> can do</h1>
                <h1 className="fw-bolder open-account-text" >for your business</h1>
            </div>
            <div className="row">
                <ul className="d-flex justify-content-center">
                    <li class="p-3">
                        <button type="button" class="btn px-3 fw-semibold btn-primary">Explore products</button>
                    </li>
                    <li class="p-3">
                        <button type="button" class="btn btn-light  px-3 fw-semibold">Find your plan</button>
                    </li>
                </ul>
            </div>
        </div>
     );
}

export default OpenAccount;