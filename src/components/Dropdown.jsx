import { useState } from "react";

function Dropdown() {
  const [option, setOption] = useState([]);
  const [nation, setNation] = useState({ name: "", code: "" });

  function handleChange(e) {
    console.log(e.target.value);
  }

  function handleInput(e) {
    setNation({ ...nation, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (nation.name && nation.code) {
      setOption([...option, nation]);
      setNation({ name: "", code: "" });
    } else {
      console.log("Enter valid input");
    }
  }

  return (
    <>
      <select onChange={handleChange}>
        <option value="">--select--</option>
        <option value="IN">India</option>
        {option.map((op) => (
          <option value={op.code}>{op.name}</option>
        ))}
      </select>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="name"
          onChange={handleInput}
          value={nation.name}
        />
        <input
          type="text"
          name="code"
          placeholder="code"
          onChange={handleInput}
          value={nation.code}
        />
        <button>Submit</button>
      </form>
    </>
  );
}

export default Dropdown;
