//import { useState } from 'react'


import './App.css'


//komponenter
import Header from './komponenter/Header';
import BoligPrisHeatmap from './komponenter/boligprisheatmap';


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Header />;
        <BoligPrisHeatmap />;

      </div>
      
      {/*<div className="card">
       <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      */}
      
    </>
  )
}

export default App
