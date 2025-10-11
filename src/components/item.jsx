import styles from './item.module.css';
const Item = (props) => {
  return (
    <li className={`${styles.ggitem} list-group-item`}>{props.gameItem}</li>
  );
};
export default Item;