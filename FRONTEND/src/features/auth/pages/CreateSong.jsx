import { useRef, useState } from "react";
import "../styles/createSong.scss";
import { useSong } from "../../home/hooks/useSong";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const CreateSong = () => {
  const fileRef = useRef(null);
  const [mood, setMood] = useState("");

  const { user, loding } = useAuth();
  const { handleCreateSong, loding_2 } = useSong();

  const navigate = useNavigate();

  console.log(user);
  // console.log(handleCreateSong)

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const file = fileRef.current.files[0];
      console.log(file);

      const data = await handleCreateSong({ file, mood });
      console.log(data);

      setMood("");
      console.log("hay");
      // fileRef(null);
      navigate("/");
      // return data;
    } catch (error) {
      console.log(error);
    }
  }

  if (loding) {
    return (
      <main>
        <h1>Loding..</h1>
      </main>
    );
  }

  if (!user) {
    return <Navigate to={"/login"} />;
  }

  if (loding_2) {
    return (
      <main>
        <h1>Loding...</h1>
      </main>
    );
  }

  return (
    <main>
      <div className="from_container">
        <form action="" onSubmit={handleSubmit}>
          <div className="input_container">
            <label htmlFor="file" className="file_label">Select file</label>
            <input ref={fileRef} type="file" id="file" hidden />
          </div>
          <div className="input_container">
            <label htmlFor="mood">Type this file mood</label>
            <input
              type="text"
              id="mood"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            />
          </div>
          <button type="submit" className="button">
            Create song
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreateSong;
