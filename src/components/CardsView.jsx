import ShopCard from "./ShopCard.jsx";

function CardsView({cards}) {
  return (
    <>
      {cards.map(card => (
        <ShopCard name={card.name} price={card.price} color={card.color} img={card.img}/>
      ))}
    </>
  )
}

export default CardsView
