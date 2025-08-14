import { useState } from "react";
import "./EventsAss.css";
function EventsAss() {
  const [over, setOver] = useState(false);

  function handleMouseOver() {
    setOver(true);
  }

  function handleMouseOut() {
    setOver(false);
  }

  function handleForm(e) {
    // console.log(e);
    // console.log(e.target[0].value);

    e.stopPropagation();
    e.preventDefault();
  }

  function handleKeyDown(e) {
    if (e.keyCode === 13) console.log(e);
  }

  return (
    <div className="EventsAss">
      <div id="img-btn-ip">
        <img
          src="https://picsum.photos/id/1/160/90"
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          style={over ? { transform: "scale(1.5)" } : {}}
        />

        <button
          onClick={(e) => console.log("Click Once")}
          onDoubleClick={() => alert("Button clicked")}
        >
          Tap
        </button>
        <input
          onFocus={() => {
            console.log("Focused on input");
          }}
          onBlur={() => {
            console.log("Focused out of input");
          }}
          type="text"
          placeholder="Input box"
        />
      </div>

      <form onSubmit={handleForm} className="form" action="submit">
        <p>This is our form</p>
        <input onKeyDown={handleKeyDown} type="text" />
        <button id="bt"> Submit</button>
      </form>
    </div>
  );
}

export default EventsAss;
