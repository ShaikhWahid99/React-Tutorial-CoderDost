import "./video.css";
function Video({
  levels,
  title,
  id,
  channel = "CoderDosttt",
  views,
  time,
  verified,
  children,
}) {
  console.log("Video rendered");

  return (
    <>
      <div onClick={() => levels.push("Video")} className="container">
        <div className="pic">
          <img
            onClick={() => levels.push("Image")}
            src={`https://picsum.photos/id/${id}/160/90`}
            alt="Katherine Johnson"
          />
        </div>
        <div className="title">{title}</div>

        <div className="channel">
          {channel} {verified && "✅"}
        </div>

        {/* <div className="channel">{channel}</div> */}
        <div className="views">
          {views} views <span>.</span> {time}
        </div>
        <div>{children}</div>
      </div>
    </>
  );
}

export default Video;
