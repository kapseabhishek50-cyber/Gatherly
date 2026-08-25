import "./Hero.css"

function NotesImages() {
    return ( 
        <div className="container">
            <div className="row">
                <div class="row  row-cols-1 row-cols-md-3 g-4 d-flex justify-content-around ">
                    <div class="col hero-Cards2 hero-Cards5">
                        <div class="card sub-card2 mb-2">
                            <img src="note1.png" class="card-img-top" alt="..."/>
                        </div>
                        <button type="button" class="btn fw-semibold btn-primary p-2 px-4">Read the report</button>
                    </div>
                    <div class="col hero-Cards2 hero-Cards5">
                        <div class="card sub-card2 mb-2">
                            <img src="note2.png" class="card-img-top" alt="..."/>
                        </div>
                        <button type="button" class="btn fw-semibold btn-primary p-2 px-4">Explore the report</button>
                    </div>
                    <div class="col hero-Cards2 hero-Cards5">
                        <div class="card sub-card2 mb-2">
                            <img src="note3.png" class="card-img-top" alt="..."/>
                        </div>
                        <button type="button" class="btn fw-semibold btn-primary p-2 px-4">Read the report</button>
                    </div>
                </div>

            </div>
        </div>
     );
}

export default NotesImages;