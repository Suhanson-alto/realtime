import { useState } from "react";

interface Props {
  items: 'strings'[],
  heading: string;
}

const ListGroup = (_props: Props) => {
  const items = ["New York", "San Francisco", "Tokyo", "London"];

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <>
      <h1>List </h1>
      {items.length === 0 && <p>No Items found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListGroup;
