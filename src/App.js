import logo from './logo.svg';
import './App.css';
import { createContext } from 'react';
import CompA from './CompA';
import CompC from './CompC';
import CompB from './CompB';


const fname= createContext();
const lname=createContext();
function App() {
  return (
  <>
{/* <CompA/> */}
<fname.Provider value='Aishwarya'>
<lname.Provider value='Antre'>
  {/* <CompC/> */}
  <CompA/>
</lname.Provider>
 
</fname.Provider>
  </>
  );
}

export default App;
export {fname,lname};
