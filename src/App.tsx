
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import RouterLayout  from './Layouts/RouterLayout'
import ComponentA from './Pages/ComponentA'
import VideoCard from './Pages/VideoCard'
import PracticeCard from './Pages/PracticeCard'
import ToDoApp from './Pages/ToDoApp'
import PythonServerData, { favBikeDetailLoader, favBikesLoader } from './Pages/PythonServerData'
import DetailBikePage from './Pages/DetailBikePage'
import { FavBikeLayout } from './Layouts/FavBikeLayout'
import HomePage from './Pages/HomePage'
import ErrorDisplay from './error/error'

function App() {

 const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={< RouterLayout/>}>
      <Route index element={< HomePage/>} />
      <Route path="check-props/" element={< ComponentA/>} />
      <Route path="use-state/" element={< VideoCard/>} />
      <Route path="use-ref/" element={< PracticeCard/>} />
      <Route path="to-do/" element={< ToDoApp/>} />
      
      <Route path="fetch-data/" element={< FavBikeLayout/>} errorElement={<ErrorDisplay />}>
          <Route index element={< PythonServerData/>} loader={favBikesLoader} />
          <Route path=":id/" element={<DetailBikePage/>} loader={favBikeDetailLoader} />
      </Route>
      <Route path="*" element={<h1>404</h1>} />
    </Route>
  )
 )
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
