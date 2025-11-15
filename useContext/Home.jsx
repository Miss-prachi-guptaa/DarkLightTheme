import { useContext } from "react"
import { ThemeContext } from "./Theme"


export const Home = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const handleChangeTheme = () => {

    return setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
    console.log(theme);
  }
  return (
    <>
      <div className={`p-4 flex flex-col  justify-center items-center h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'
        }`}>
        <h1>Theme</h1>
        <button className={`bg-blue-700 hover:bg-slate-700 text-white rounded-md mt-4 p-4 `} onClick={handleChangeTheme}>{theme === "dark" ? "Change to Light" : "Change To Dark"}</button>
      </div>
    </>
  )
}