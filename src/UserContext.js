'use client'
import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";
import { useRefreshUserMutation } from './redux/services/auth/refreshTokenAPI';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [authToken, setAuthToken] = useState(null)
    const [refreshUser] = useRefreshUserMutation()
    
    useEffect(() => {
        localStorage.getItem('authToken')
        const token = localStorage.getItem('authToken')
        if (token) {
            setAuthToken(JSON.parse(token))
            setUser(jwtDecode(token))
        }
    }, [])

    const setCurrentUser = (response) => {
        setAuthToken(response.data)
        setUser(jwtDecode(response.data.access))
        localStorage.setItem('authToken', JSON.stringify(response.data))
    }
    
    const LogoutUser = () => {
        setUser(null)
        setAuthToken(null)
        localStorage.removeItem('authToken')
    }

    const updateToken = async () => {
        if (!authToken?.refresh) return
        const response = refreshUser(new URLSearchParams({
            refresh: authToken.refresh,
        }))
        response.then(async response => {
            if (response.data) {
                setAuthToken(response.data)
                setUser(jwtDecode(response.data.access))
                localStorage.setItem('authToken', JSON.stringify(response.data))
            }
            else {
                LogoutUser()
            }
        })
    }

    const changeUser = (newUser) => {
        setUser((prevUser) => ({
            ...prevUser,
            user_id: newUser.user_id,
            name: newUser.name,
            family: newUser.family,
            address: newUser.address,
        }))
    }

    const contextData = {
        setCurrentUser: setCurrentUser,
        LogoutUser: LogoutUser,
        updateToken: updateToken,
        changeUser: changeUser,
        user: user
    }

    useEffect(() => {
        let fourMinutes = 1000 * 60 * 4
        const interval = setInterval(() => {
            if(authToken){
                updateToken()
            }
        }, fourMinutes)
        return ()=> clearInterval(interval)
    }, [authToken])

    return (
        <UserContext.Provider value={contextData}>
            {children}
        </UserContext.Provider>
    )
}