import "./Hero.css";

function News() {
    return ( 
        <div className="container mt-5 mb-5">
            <div className="row text-center p-5">
                <p className="fw-bold">What's new</p>
                <h2 className="fw-bolder" style={{fontSize:"4rem"}}>Making news, making impact</h2>
            </div>
            <div className="row mt-5">
                <div className="col-8 news-card hero-Cards4">
                    <img src="news1.png"/>
                    <img src="news2.png"/>
                </div>
                <div className="col-4 news-card2 hero-Cards3">
                    <img className="mb-5 mt-3" src="news3.png"/>
                    <img src="news4.png"/>
                </div>
            </div>
        </div>
     );
}

export default News;