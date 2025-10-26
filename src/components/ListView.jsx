import ShopItem from "./ShopItem.jsx";

function ListView({items}) {
  return (
    <>
      {items.map(item => (
        <ShopItem name={item.name} price={item.price} color={item.color} img={item.img}/>
      ))}
    </>
  )
}

export default ListView
