function ShopItem({name, price, color, img}) {
  return (
    <>
      <div className="item">
        <img className="item-img" src={img} alt="Item Image"/>
        <div className="item-name">{name}</div>
        <div className="item-color">{color}</div>
        <div className="item-price">${price}</div>
        <button className="item-add-btn" type="button">ADD TO CART</button>
      </div>
    </>
  )
}

export default ShopItem
