import React, { createContext, useState  } from 'react'
import NpmExamContext from './NpmExamContext';


export const ThemeContext = createContext();

export default function NpmExampleContext() {
    const [theme, setTheme] = useState('bg-dark'); 

    const handleToggleTheme = ()=>{
        setTheme(theme==='bg-dark'?'bg-danger':'bg-dark')
    }
  return (
        
      <ThemeContext.Provider value={theme}>
       <div>
            <div className='bg-danger'>
                Nội dung tesst .bg-dark
            </div>
            <div>
                <button onClick={handleToggleTheme}>Change theme</button>
                <button>Test</button>
            </div>
            <NpmExamContext />
       </div>
      </ThemeContext.Provider>
  )
}