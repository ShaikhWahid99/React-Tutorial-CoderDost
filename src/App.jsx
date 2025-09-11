import "./App.css";
import videoDB from "./data";
import ListAss from "./components/ListAss";
import EventsAss from "./components/EventsASs";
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
<<<<<<< Updated upstream
    <div
      className="App"
      onClick={() => {
        levels.push("App");
        console.log(levels.reverse().join(">"));
      }}
    >
      <StateAss></StateAss>

      <button
        onClick={() =>
          setVideos([
            ...videos,
            {
              id: videos.length + 1,
              title: "Node JS Tutorial",
              views: "800k",
              time: "2 month ago",
              channel: "CoderDost",
              verified: true,
            },
          ])
        }
        style={{ marginTop: "10px" }}
      >
        {" "}
        Add Video
      </button>

      <div>Videos</div>

      {videos.map((video) => (
        <Video
          key={video.id}
          id={video.id}
          title={video.title}
          views={video.views}
          time={video.time}
          channel={video.channel}
          verified={video.verified}
          levels={levels}
        >
          <PlayButton
            msgg={msg}
            onPlay={(mg) => console.log(mg, video.title)}
            onPause={() => console.log("Paused", video.title)}
          >
            {video.title}
          </PlayButton>
        </Video>
      ))}

      {/* <div className="list-section">
        <List layout="numbered" items={videos} />
        <List layout="alpha" items={videos} />
        <List layout="bullet" items={videos} />
      </div> */}

      <div
        style={{
          display: "inline-block",
          width: "100%",
          textAlign: "center",
          border: "2px solid yellowGreen",
        }}
      >
        <EventsAss> </EventsAss>

        <button onClick={handleClick}>Print</button>
      </div>

      <Counter></Counter>
=======
    <div className="App">
      <Filtered></Filtered>
      <Dropdown></Dropdown>
      <AddVideos addVideo={addVideo}></AddVideos>
      <VideoList videos={videos}></VideoList>
>>>>>>> Stashed changes
    </div>
  );
}

export default App;
