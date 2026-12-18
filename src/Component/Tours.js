import Card from "./Card";
function Tours({tours,removeTour}){
    return(
        <div className="container">
            <div>
                <h2 className="title">Chlo ghui ghumi krte hai sb sath me </h2>
            </div>
            <div className="cards">
            {
                tours.map((tour) => {
                    return <Card key={tour.id} {...tour} removeTour = {removeTour}></Card>

                })
            }
            </div>
        </div>
    )

}

export default Tours;