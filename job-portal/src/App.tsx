import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.tsx'
import JobList from './pages/JobList.tsx'
import JobDetail from './pages/JobDetail.tsx'
import ApplyJob from './pages/ApplyJob.tsx'
import PostJob from './pages/PostJob.tsx'
import NotFound from './pages/NotFound.tsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/jobs/:id/apply" element={<ApplyJob />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
