//import { useState } from 'react'


import './App.css'


//komponenter
import Header from './komponenter/Header';
import Fetch from './komponenter/Fetch';


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Header />;
        <Fetch />;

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
