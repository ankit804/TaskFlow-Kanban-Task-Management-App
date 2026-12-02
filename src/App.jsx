import Router from "./Routers/Router"
import "./App.css"
function App({isDark}) {

  return (<>
  <div className={isDark ? "app-active": "app" }>
    <Router />
  </div>
    
  </>)
}

export default App;