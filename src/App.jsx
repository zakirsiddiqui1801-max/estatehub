
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'

import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import Footer from './Component/Footer'

import Welcome from './Pages/Welcome'
import Properties from './Pages/Properties'
import About from './Pages/About'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
import AdminLogin from './Pages/AdminLogin'
import AdminDashboard from './Pages/AdminDashboard'
import AddProperty from './Pages/AddProperty'
import EditProperty from './Pages/EditProperty'
import UserLogin from './Pages/UserLogin'
import Signup from './Pages/Signup'

import './App.css'
import './Component/Footer.css'

function Home() {
  return <Hero />
}

function AppLayout() {
  const location = useLocation()

  const isAdminPage = location.pathname.startsWith('/admin')
  const isWelcomePage = location.pathname === '/'

  const showNavbar = !isAdminPage && !isWelcomePage
  const showFooter = !isAdminPage

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        {/* Welcome Page */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<Signup />} />

        {/* Website Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin Pages */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add-property" element={<AddProperty />} />
        <Route path="/admin/edit-property/:id" element={<EditProperty />} />
      </Routes>

      {showFooter && (
        <Footer hideContactButton={isWelcomePage} />
      )}
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
