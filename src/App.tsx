import { Routes, Route} from 'react-router'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Projects from './pages/Projects'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='projects' element={<Projects />} />
        {/*
        <Route path='projects/:slug' element={<ProjectDetail />} />
        <Route path='about' element={<About />} />
        <Route path='*' element={<NotFound />} /> */}
      </Route>
    </Routes>
  )
}

export default App
