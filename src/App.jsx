import "./App.css";
import videoDB from "./data";
import ListAss from "./components/ListAss";
import EventsAss from "./components/EventsAss";
import Counter from "./components/Counter";
import { useState } from "react";
import StateAss from "./components/StateAss";
import AddVideos from "./components/AddVideos";
import VideoList from "./components/VideoList";
import Dropdown from "./components/Dropdown";
import Filtered from "./components/Filtered";
function App() {
  console.log("App rendered");

  const [videos, setVideos] = useState(videoDB);

  function addVideo(video) {
    setVideos([...videos, { ...video, id: videos.length + 1 }]);
  }

  return (
    <div className="App">
      <Filtered></Filtered>
      <Dropdown></Dropdown>
      <AddVideos addVideo={addVideo}></AddVideos>
      <VideoList videos={videos}></VideoList>
    </div>
  );
}

export default App;
