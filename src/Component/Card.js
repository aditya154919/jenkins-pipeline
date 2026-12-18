import data from "../data";

function Card({id,name,price,description,images,removeTour}){


  
    
  return(<div className="card">

    <img src={images} className="images"></img>
    <div className="tour-information">
      <div className="tour-details">
        <h3 className="tour-price">${price}</h3>
      <h3 className="tour-name">{name}</h3>
      
      <div className="description">{description}</div>
    </div>
    </div>
    <button className="btn-res" onClick={() => removeTour(id)}>
      Not Intrested
    </button>
    

  </div>)
}

export default Card;

