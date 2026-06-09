'use client'
import { createContext } from "react"
import CheckMobile from "./components/auth/CheckMobile"
import Login from "./components/auth/Login"
import Register from "./components/auth/Register"
import Verify from "./components/auth/Verify"
import ChangePassword from "./components/auth/ChangePassword"
import UpdateUser from "./components/auth/UpdateUser"

export const UserContext = createContext()

export function UserProvider({ children }) {
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user')) : null

  const setCurrentUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user))
  }

  const LogoutUser = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('loginCheck')
    window.location.href = '/'
  }

  const changeUser = (data) => {
    const updated = JSON.parse(localStorage.getItem('user'))
    if (updated) {
      localStorage.setItem('user', JSON.stringify({ ...updated, ...data }))
    }
  }

  const data = {
    login: <Login setExpanded={() => {}} setLogin={() => {}} setRegister={() => {}} setVerify={() => {}} setRememberPass={() => {}} setChangePass={() => {}} />,
    register: <Register setExpanded={() => {}} setRegister={() => {}} setLogin={() => {}} setVerify={() => {}} setPassword={() => {}} setMobileNumber={() => {}} />,
    changePass: <ChangePassword setChangePass={() => {}} setExpanded={() => {}} user_id={user?.id} />,
    verify: <Verify setVerify={() => {}} setExpanded={() => {}} setChangePass={() => {}} mobile_number="" password={""} setUser={setCurrentUser} rememberPass={false} setRememberPass={() => {}} user_id={user?.id} />,
    update: <UpdateUser />,
    forgetPass: <CheckMobile setExpanded={() => {}} setUser={setCurrentUser} setCheckMobile={() => {}} setRememberPass={() => {}} setVerify={() => {}} />
  }

  return (
    <UserContext.Provider value={{ data, user, setCurrentUser, LogoutUser, changeUser }}>
      {children}
    </UserContext.Provider>
  )
}
