import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import GameItems from './components/gameItems';
import ErrorMessage from './components/errorMessage';

function App() {
 let games = ["CLASH OF CLANS", "BATTLEGROUNDS MOBILE INDIA", "AMONG US", "MINI MILITIA", "CLASH ROYALS"];
 // let games = [];
  return (
    <React.Fragment>
      <h1>GAMES</h1>

      <ErrorMessage gameItems={games} />
      <GameItems games={games} />
    </React.Fragment>
  );
}

export default App;