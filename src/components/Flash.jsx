import { createContext, useContext, useEffect, useState } from 'react';

const FlashContext = createContext(() => {});

export function FlashProvider({ children }) {
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (!message) return;
        const t = setTimeout(() => setMessage(null), 3500);
        return () => clearTimeout(t);
    }, [message]);

    return (
        <FlashContext.Provider value={{ message, flash: setMessage }}>
            {children}
        </FlashContext.Provider>
    );
}

export const useFlash = () => useContext(FlashContext).flash;

export function Flash() {
    const { message } = useContext(FlashContext);
    return message ? <div className="alert">{message}</div> : null;
}
