import { createContext, useState } from "react";

export const SongContext = createContext();

export const SongProvider = ({ children }) => {
  const [loding_2, setLoding_2] = useState(false);
  const [song, setSong] = useState(null);

  return (
    <SongContext.Provider value={{ loding_2, setLoding_2, song, setSong }}>
      {children}
    </SongContext.Provider>
  );
};
