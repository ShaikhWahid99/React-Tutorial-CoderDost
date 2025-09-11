import PlayButton from "./PlayButton";
import Video from "./video";

function VideoList({ videos }) {
  let msg = "Playinggg";

  return (
    <>
      {videos.map((video) => (
        <Video
          key={video.id}
          id={video.id}
          title={video.title}
          views={video.views}
          time={video.time}
          channel={video.channel}
          verified={video.verified}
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
    </>
  );
}

export default VideoList;
