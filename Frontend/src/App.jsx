import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Routes,Route} from 'react-router'
import Navbar from "./Components/navbar.jsx"
import UserRegistration from './Pages/userReg.jsx'
import UserLogin from './Pages/userLogin.jsx'
import UserDashboard from './Pages/userDashboard.jsx'
import AddExpense from './Pages/addExpense.jsx'
import Viewexpense from './Pages/viewexpense.jsx'
import AdminLogin from './Pages/adminlogin.jsx'
import Admindash from './Pages/admindash.jsx'
import Viewusers from './Pages/viewusers.jsx'
import Viewuserexpense from './Pages/viewuserexp.jsx'
import { Toaster, toast } from 'sonner'
import Forgetpassword from './Pages/forgetpassword.jsx'
import Passwordreset from './Pages/passwordresetpage.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Toaster />
      <Routes>
         <Route path="/" element={<Navbar/>}/>
         <Route path="/register" element={<UserRegistration/>}/>
          <Route path="/login" element={<UserLogin/>}/>
              <Route path="/userdash" element={<UserDashboard/>}/>
               <Route path="/addexpense" element={<AddExpense/>}/>
                <Route path="/viewexpense" element={<Viewexpense/>}/>
                <Route path="/adminlogin" element={<AdminLogin/>}/>
                <Route path="/admindash" element={<Admindash/>}/>
                 <Route path="/viewusers" element={<Viewusers/>}/>
                 <Route path="/viewuserexpense/:id" element={<Viewuserexpense/>}/>
                 <Route path="/forgetpassword" element={<Forgetpassword/>}/>
                  <Route path="/passwordreset" element={<Passwordreset/>}/>
      </Routes>
    </>
  )
}

export default App
