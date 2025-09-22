const ErrorMessage = ({ gameItems }) => {

  let games = ["CLASH OF CLANS", "BATTLEGROUNDS MOBILE INDIA", "AMONG US", "MINI MILITIA", "CLASH ROYALS"];
  if (!gameItems || gameItems.length === 0) {
    return <h3>No Games Available</h3>;
  }
  return null; 
};

export default ErrorMessage;
