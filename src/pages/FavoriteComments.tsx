import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export const FavoriteDigimon = () => {
  const cartSlice = useSelector((state: RootState) => state.commentsState.favorites);

  return (
    <>
      <h1>Tu carrito de compras</h1>
      {cartSlice.map((digimon) => (
       <article 
            key={digimon.id} 
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "10px"
            }}
          >
            <h3>{digimon.name}</h3>

            <img 
              src={digimon.image} 
              alt={digimon.name} 
              width={150}
            />
          </article>
      ))}
    </>
  );
};