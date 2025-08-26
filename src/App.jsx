import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Github from './Components/Github/Github'
import { GithubInfoFunction } from './Components/Github/Github'
function App() {

  // const router  = createBrowserRouter([
//      {
//       path: '/',
//       element: <Layout />,
//       children:[
//         {
//           path: '',
//           element: <Home />
//         },
//         {
//           path: 'about',
//           element: <About />
//         },
//         {
//           path: 'github',
//           element: <Github />,
//           loader: GithubInfoFunction
//         },
//         {
//           path: 'contact',
//           element: <Contact />
//         }
//       ]
//      }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
       <Route path='' element={<Home />} />
       <Route path='about' element={<About />} />
       <Route path='contact' element={<Contact />}/>
       <Route path='github' element={<Github />} loader={GithubInfoFunction} />
    </Route>
  )
)

  return (
    <RouterProvider router={router} />
  );
}

export default App;
