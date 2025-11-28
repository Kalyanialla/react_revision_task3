// import React, { useContext } from 'react'
// import { ThemeContext } from './App'

// export const ThemeTask = () => {
//     const{theme,setTheme} = useContext(ThemeContext)
//   return (
//     <div style={{background:theme === "light" ?"green":"red"}}>
//         <h1>context api</h1>
//         <button onClick={()=>setTheme(theme === "light" ?"black":"light" )}>change theme</button>
//     </div>
//   )
// }



// css 
import React, { useContext } from 'react'
import { ThemeContext } from './App'
import './ThemeTask.css'

export const ThemeTask = () => {
    const { theme, setTheme } = useContext(ThemeContext)

    return (
        <div className={`theme-container ${theme === "light" ? "theme-light" : "theme-dark"}`}>
            <h1>Context API</h1>
            <button onClick={() => setTheme(theme === "light" ? "black" : "light")}>
                Change Theme
            </button>
        </div>
    )
}
