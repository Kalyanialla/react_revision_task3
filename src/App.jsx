import React, { createContext, useState } from "react";
import { ThemeTask } from "./ThemeTask";
import { ControlledForm } from "./ControlledForm";
import { UnctrolledForm } from "./UnctrolledForm";

// ✅ Create the context
export const ThemeContext = createContext();

export const App = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div>
     
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <ThemeTask />
      </ThemeContext.Provider>
      <ControlledForm></ControlledForm>
      <UnctrolledForm></UnctrolledForm>
      
    </div>
  );
};
