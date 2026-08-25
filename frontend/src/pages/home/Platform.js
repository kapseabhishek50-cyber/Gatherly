import "./Hero.css"

function Platform() {
    return ( 
        <div className="container mb-5">
            <div className="row text-center plattext">
                <h1 className="fs-1 fw-bold">One platform.</h1>
                <h1 className="fw-bold">Endless ways to work together.</h1>
            </div>
            <div className="row mt-5 platval">
                <div className="col  d-flex justify-content-around">
                    <p className="fs-5 text-muted">Collaboration</p>
                    <p className="fs-5 text-muted">Customer support</p>
                    <p className="fs-5 text-muted">Marketing</p>
                    <p className="fs-5 text-muted">Sales</p>
                    <p className="fs-5 text-muted">Employee engagement</p>
                </div>
            </div>
            <div className="row platimg">
                <div className="col-6 mt-5 plattexs">
                    <div className="mb-5">
                        <ul>
                            <li><span className="fw-bold text-black lh-lg">Foster community in hybrid teams:</span> Get company-wide updates, recognition, and social feeds that connect remote employees.</li>
                            <li><span className="fw-bold text-black lh-lg">Create immersive experiences:</span> Host interactive all-hands, learning sessions, and celebrations teams love.</li>
                            <li><span className="fw-bold text-black lh-lg">Communicate on your schedule:</span> Share video updates asynchronously — no extra meetings.</li>
                            <li><span className="fw-bold text-black lh-lg">Reinforce culture and recognition:</span> Celebrate wins, milestones, and initiatives with rich media and live events.</li>
                            <li><span className="fw-bold text-black lh-lg">Measure engagement to improve:</span> Track participation with analytics from Events, Clips, and Workvivo.</li>
                        </ul>
                    </div>
                    <div className="hero-Cards3 mt-5 ">
                        <button type="button" class="btn fw-semibold btn-primary p-2 px-4">Explore products</button>
                    </div>
                </div>
                <div className="col-6 platfrom mt-5 platimg">
                    <img src="platform.png"/>
                </div>
            </div>
        </div>
     );
}

export default Platform;