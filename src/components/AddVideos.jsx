import { useState } from "react";
import "./AddVideos.css";

function AddVideos({ addVideo }) {
  const initialState = {
    time: "2 month ago",
    channel: "CoderDost",
    verified: true,
    title: "",
    views: "",
  };

  const [video, setVideo] = useState(initialState);

  function handleSubmit(e) {
    e.preventDefault();
    addVideo(video);
    setVideo(initialState);
    // console.log(video);
  }

  function handleChange(e) {
    setVideo({
      ...video,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <form action="">
      <input
        type="text"
        name="title"
        placeholder="title"
        onChange={handleChange}
        value={video.title}
      />
      <input
        type="text"
        name="views"
        placeholder="views"
        onChange={handleChange}
        value={video.views}
      />
      <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
        {" "}
        Add Video
      </button>
    </form>
  );
}

export default AddVideos;
