import Header from "./components/header/Header"
import { Outlet } from "react-router-dom"

export default function App() {
  return (
    <div>
      <Header />

      <Outlet /> {/* здесь будут появляться Day1, Day2, Day3... */}

    </div>
  )
}
