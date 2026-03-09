import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

export async function createSong({ file, mood }) {

  // console.log(file, mood)

  const formData = new FormData();

  formData.append("song", file);
  formData.append("mood", mood);

  const respons = await api.post(`/songs`, formData);

  return respons.data;
}

export async function getSong({ mood }) {
  console.log(mood);
  const respons = await api.get(`/songs?mood=${mood}`);

  return respons.data;
}
