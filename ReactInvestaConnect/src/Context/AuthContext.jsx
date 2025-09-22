import { useState, useContext , createContext} from "react";

const AuthContext = createContext(
    {
        user : null,
        token: null,
        passwordReset: false,
        setUser: ()=> {},
        setToken: () => {},
        setPasswordReset: false,
    }
)

export const ContextProvider = ({children}) => {
    const [user, _setUser] = useState(JSON.parse(localStorage.getItem('user')) || {});
    
    const [token, _setToken] = useState(localStorage.getItem('ACCESS_TOKEN'));
    const [passwordReset, _setPasswordReset] = useState(localStorage.getItem('Reset_pass_state'));
    
    const setUser = (user) => {
        _setUser(user);
        if(user){
            localStorage.setItem('user', JSON.stringify(user));
        }else{
            localStorage.removeItem('user');
        }
    }
    const setToken = (token) => {
        _setToken(token);
        if(token){
            localStorage.setItem('ACCESS_TOKEN', token);
        }else{
            localStorage.removeItem('ACCESS_TOKEN');
        }
    }
    
    const setPasswordReset = (state) => {
        _setPasswordReset(state);
        if(state){
            localStorage.setItem('Reset_pass_state', state);
        }else{
            localStorage.removeItem('Reset_pass_state');
        }
    }

    return (
        <AuthContext.Provider value={{user, token, setUser, setToken, passwordReset, setPasswordReset}}>
            {children}
        </AuthContext.Provider>
    )
}

export const UserStateContext = () => useContext(AuthContext);