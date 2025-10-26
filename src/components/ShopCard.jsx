function ShopCard({name, price, color, img}) {
  return (
    <>
      <div className="card">
        <div className="card-info-top">
          <div className="card-name">{name}</div>
          <div className="card-color">{color}</div>
        </div>
        <div className="card-info-bottom">
          <div className="card-price">${price}</div>
          <button className="card-add-btn" type="button">ADD TO CART</button>
        </div>
        <img className="card-img" src={img} alt="Card Image"/>
      </div>
    </>
  )
}

export default ShopCard
