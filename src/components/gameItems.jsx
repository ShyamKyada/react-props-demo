import Item from "./item";
const GameItems = ({ games }) => {
  if (!games || games.length === 0) {
    return <h3>No Games Available</h3>;
  }

  return (
    <ul className="list-group">
      {games.map((item) =>
        <Item key={item} gameItem={item}> </Item>
      )}
    </ul>
  );
};

export default GameItems;
