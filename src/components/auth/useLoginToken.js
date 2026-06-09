'use client'
import { useRouter } from 'next/navigation'
import Swal from 'sweetalert2'

const useLoginToken = () => {
  const isValidIranianMobile = (mobileNumber) => {
    const pattern = /^(\+98|0)?9\d{9}$/
    return pattern.test(mobileNumber)
  }

  const loginToken = async (mobile_number, password, userContext, router) => {
    const response = await fetch('/api/proxy?path=/accounts/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ mobile_number, password })
    })
    const result = await response.json()

    if (result.ok === false) {
      Swal.fire({
        icon: 'info',
        title: result.error?.detail || 'Login failed'
      })
    } else {
      userContext.setCurrentUser(result)
      localStorage.setItem("loginCheck", "true")
      Swal.fire({
        icon: 'success',
        title: "Signed in successfully"
      })

      const redirectUrl = localStorage.getItem('redirectUrl')
      router.push(redirectUrl || '/')
    }
  }

  return { loginToken, isValidIranianMobile }
}

export default useLoginToken
