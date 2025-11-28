import { BrowserRouter, Route, Router, Routes } from "react-router"
import Home from "./Pages/Home"
import Shop from "./Pages/Shop"
import Layout from "./Component/layout/Layout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path="/shop" element={<Shop/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
