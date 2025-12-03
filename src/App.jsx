import "./App.css";
import Questions from "./components/Questions";
function App()
{
  return (
    <div className="container">
       
      <div className="questions-wrapper">
          <h1 className="header-title">Questions</h1>
          <Questions/>
        
      </div>
    </div>
  )
}
export default App