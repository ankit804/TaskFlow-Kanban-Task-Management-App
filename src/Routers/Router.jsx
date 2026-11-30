import { BrowserRouter,Routes,Route } from "react-router-dom";
import Layout from "../Layouts/Layout";
import Dashboard from "../Pages/Dashboard";
import Settings from "../Pages/Settings";
import About from "../Pages/About";

function Router(){
    return (<>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard/>}/>
                    <Route path="/settings" element={<Settings/>}/>
                    <Route path="/about" element={<About/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    </>)
}

export default Router;