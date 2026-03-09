import FaceExpression from "../../Expression/components/FaceExpression";
import PlayerTwo from "../components/PlayerTwo";
// import Player from "../components/Player";
import { useSong } from "../hooks/useSong";

const Home = () => {
  const { handleGetSong } = useSong();

  return (
    <>
      <FaceExpression
        onClick={(expression) => {
          handleGetSong({ mood: expression });
        }}
      />
      {/* <Player /> */}
      <PlayerTwo/>
    </>
  );
};

export default Home;
