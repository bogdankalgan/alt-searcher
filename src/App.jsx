import AppRouter from "@/router/AppRouter.jsx";
import {AuthProvider} from "@/context/AuthContext.jsx";
import './App.css'

function App() {

  return (
    <>
        <AuthProvider>
            <AppRouter/>
        </AuthProvider>
    </>
  )
}

export default App
