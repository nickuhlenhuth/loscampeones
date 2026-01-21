import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Locations from './pages/Locations'
import LocationDetail from './pages/LocationDetail'
import Memberships from './pages/Memberships'
import Classes from './pages/Classes'
import Trainers from './pages/Trainers'
import TrainersLocation from './pages/TrainersLocation'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="locations" element={<Locations />} />
        <Route path="locations/:slug" element={<LocationDetail />} />
        <Route path="memberships" element={<Memberships />} />
        <Route path="classes" element={<Classes />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="trainers/:slug" element={<TrainersLocation />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
      </Route>
    </Routes>
  )
}

export default App
