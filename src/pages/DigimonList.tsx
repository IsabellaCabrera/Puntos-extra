import {  useEffect } from "react"; 
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import type { RootState } from "../redux/store";
import { savedigimon,addFavoriteComment } from "../redux/slices/CommentSlice";

export const DigimonList = () => {
  const comments = useSelector(
    (state: RootState) => state.commentsState.Digimon
  );
  console.log(comments);
  
  const Digimon = useSelector(
    (state: RootState) => state.commentsState.Digimon
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const getComments = async () => {
      try {
        const res = await fetch(
          "https://digi-api.com/api/v1/digimon?pageSize=25"
        ).then((res) => res.json());

        dispatch(savedigimon(res.content));
      } catch (error) {
        console.error(error);
      }
    };

    getComments();
  }, [dispatch]);
 
  const handleFavorites = (digimon:any) => {
      dispatch(addFavoriteComment(digimon)); 
  };

  const handleNavigateToFavorites = () => {
    navigate('/favorites');
  }

  return (
    <>
      <h1>Digimon List</h1>
      <button 
              onClick={() => handleNavigateToFavorites()}
            >
              favoritos
            </button>
      <section style={{ display: "grid", gap: "20px" }}>
        {comments.map((digimon: any) => (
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

            <button 
              onClick={() => handleFavorites(digimon)}
            >
              Captura
            </button>
          </article>
        ))}
      </section>
    </>
  );
};
