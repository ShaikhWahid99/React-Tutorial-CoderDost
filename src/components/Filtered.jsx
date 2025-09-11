import { useState } from "react";

function Filtered() {
  const list = ["IN", "Pak", "China", "Eur"];

  const [filteredList, setFilteredList] = useState([]);

  function handleInput(e) {
    setFilteredList(list.filter((li) => li.indexOf(e.target.value) > -1));
  }
  return (
    <>
      <input onChange={handleInput} placeholder="Search" />

      {filteredList.map((li) => (
        <div>{li}</div>
      ))}
    </>
  );
}

export default Filtered;
