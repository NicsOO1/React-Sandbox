import { useState } from "react";

function App() {

  const [color, setColor] = useState('white');

  return (
    <>
      <div className="container" style={{backgroundColor : color}}>
        <button onClick={() =>color == 'white' ? setColor('black') : setColor('white')}>click me</button>
      </div>
    </>
   
  );
}

export default App;
