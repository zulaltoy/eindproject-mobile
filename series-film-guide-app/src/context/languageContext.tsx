import { StyleSheet, Text, View } from 'react-native'
import React, {  createContext, PropsWithChildren, useState, useContext } from 'react'

type Language = 'en' | 'tr';

interface languageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
}

const languageContext = createContext<languageContextType>({
    language: 'en',
    setLanguage: () => {},
    toggleLanguage: () => {}
});

export const LanguageProvider =({children}:PropsWithChildren) => {
const [language, setLanguage] = useState<Language>('en');


const toggleLanguage=()=>{

    setLanguage(prev => prev === 'en' ? 'tr' : 'en');
}

return (
    <languageContext.Provider value={{ language, setLanguage,toggleLanguage }}>
      {children}
    </languageContext.Provider>
  );
};

export const useLanguage = () => useContext(languageContext);