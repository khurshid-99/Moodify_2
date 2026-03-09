import { useContext } from "react";
import { SongContext } from "../song.context";
import { createSong, getSong } from "../services/song.api";

export const useSong = () => {
  const context = useContext(SongContext);

  const { loding_2, setLoding_2, song, setSong } = context;

  async function handleGetSong({ mood }) {
    setLoding_2(true);
    try {
      const data = await getSong({ mood });
      
      console.log(mood, data);
      setSong(data.song);

    } catch (error) {
      console.log(error);
    } finally {
      setLoding_2(false);
    }
  }

  async function handleCreateSong({ file, mood }) {
    setLoding_2(true);
    try {
      const respons = await createSong({ file, mood });
      await handleGetSong();
      console.log(respons.data);
      return respons.data;
    } catch (error) {
      console.log(error);
    } finally {
      setLoding_2(false);
    }
  }

  return { loding_2, song, handleGetSong, handleCreateSong };
};
