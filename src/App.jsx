import {Routes,  Route, Navigate} from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {


  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/signup" element ={<Signup/>}/>
      <Route path="/login" element={<Login />} />

      <Route 
        path="/dashboard" element = {
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>
        }/>
    </Routes>
  );
};

export default App;
