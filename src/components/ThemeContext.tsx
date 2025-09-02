import React, {useState, createContext, useContext} from 'react'
const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);
export function ThemeProvider({children}) {
    const [theme, setTheme] = useState('light');
    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };
    const themeStyle = theme === 'light' ? {backgroundColor: 'white', color: 'black'} : {backgroundColor: 'black', color: 'white'};
    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            <div style={themeStyle}>{children}</div>
        </ThemeContext.Provider>
    );
}