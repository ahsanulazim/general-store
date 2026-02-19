import { createContext, useEffect, useState } from "react"

export const ThemeProvider = createContext();

const ThemeContext = ({ children }) => {

    const [isDark, setIsDark] = useState(true);

    const toggleTheme = () => {
        setIsDark(!isDark);
    }

    useEffect(() => {

        if (isDark) {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
        }

    }, [isDark])

    const data = {
        toggleTheme,
        isDark
    }

    return (
        <ThemeProvider value={data}>{children}</ThemeProvider>
    )
}

export default ThemeContext