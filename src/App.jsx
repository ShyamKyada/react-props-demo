import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import GameItems from './components/gameItems';
import ErrorMessage from './components/errorMessage';
import styles from './components/item.module.css';
import Container from './components/container.jsx';

function App() {
 let games = ["CLASH OF CLANS", "BATTLEGROUNDS MOBILE INDIA", "AMONG US", "MINI MILITIA", "CLASH ROYALS"];
 // let games = [];
  return (
    <Container>
      <h1 className={`${styles.heading}`}>GAMES</h1>
      <ErrorMessage gameItems={games} />
      <GameItems games={games} />
    </Container>
  );
}

export default App;