import './App.css';
import Card from './Card';
import pc from "./assets/pc.jpg"


const firstName = null

function App() {
  return (
    
    <div className="container mt-5" style={{ width: "18rem" }}>
      <Card/>

       <h2 className="mt-3">
        Bonjour {firstName ? firstName : "là !"}
      </h2>
       {firstName && (
        <img
          src={pc}
          alt="profile"
        />
       )}
    </div>
    
  );
}

export default App;
