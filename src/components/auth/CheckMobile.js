'use client'
import React from "react"
import { useRememberPasswordAPIMutation } from "../../redux/services/auth/registerAPI"
import { useFormik } from "formik"
import queryString from 'query-string'
import Swal from 'sweetalert2'
import { motion } from "framer-motion"
import { FaUserEdit } from "react-icons/fa"
import useLoginToken from "./useLoginToken"

export default function CheckMobile({ setExpanded, setUser, setCheckMobile, setRememberPass, setVerify }) {
  const { isValidIranianMobile } = useLoginToken()
  const [RememberPasswordAPI, { error, isError }] = useRememberPasswordAPIMutation()
  const form = useFormik({
    initialValues: { mobile_number: "" },

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      if (isError) {
        console.log(error.data)
      }
      else {
        const response = await RememberPasswordAPI(queryString.stringify({
          mobile_number: values.mobile_number,
        }))
        console.log(response)
        if (response.data) {
          Swal.fire({
            icon: 'success',
            text: `Activation code sent successfully`,
          })
          setRememberPass(false)
          setUser(response?.data?.user_id)
          setCheckMobile(false)
          setVerify(true)
        } else {
          Swal.fire({
            icon: 'warning',
            text: response.error.data.non_field_errors,
          }).then(() => {
            resetForm()
          })

        }

        setTimeout(() => {
          setSubmitting(false)
        }, 2000)
      }
    },
    validate: (values) => {
      const errors = {}
      if (!values.mobile_number) {
        errors.mobile_number = 'Please enter your phone number'
      } else if (!isValidIranianMobile(values.mobile_number)) {
        errors.mobile_number = 'Invalid phone number format'
      }
      return errors
    }
  })

  return (
    <div className="relative top-16">
      <div className="max-w-[1236px] mx-auto px-2 py-8 pb-10">
        <div className="relative py-3 max-w-xs md:max-w-xl sm:mx-auto m-auto">
          <div className="relative px-4 pb-10 pt-5 bg-[#ffffff71] backdrop-blur-[9px] shadow-2xl z-[90] rounded-md">
            <button className="text-gray-600" onClick={() => { setExpanded(false); setRememberPass(false); }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="max-w-md mx-auto pt-6 text-grey font-bold">
              <div className="flex justify-between items-center mb-2">
                <div className="flex gap-2 justify-center items-center">
                  <FaUserEdit size={20} />
                  <h4>Reset Password</h4>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                <form onSubmit={form.handleSubmit}>
                  <div className="space-y-2 text-gray-700 text-sm">
                    <div className="relative">
                      <input
                        autoComplete="off"
                        id="mobile_number"
                        name="mobile_number"
                        type="text"
                        value={form.values.mobile_number}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                        className="pl-5 text-left rounded-md h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md"
                        placeholder="Phone number"
                      />
                    </div>
                    <motion.div animate={{ x: [-5, 5, -5, 5, 0] }} transition={{ duration: 0.4 }}>
                      {form.errors.mobile_number && form.touched.mobile_number && (
                        <span className="block text-gold mb-5">{form.errors.mobile_number}</span>
                      )}
                    </motion.div>

                    <div className="bg-[#e6e4e4ee] backdrop-blur-[2px] mt-2 relative mx-auto max-w-md rounded-lg bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg">
                      <button
                        type="submit"
                        onClick={form.submitForm}
                        disabled={form.isSubmitting}
                        className="w-full m-[0.1rem] text-lg font-bold inline-block rounded bg-neutral-50 px-6 pb-2 uppercase leading-normal text-grey hover:text-secondary-900 flex-1 backdrop-brightness-150 shadow-2xl py-3 focus:bg-neutral-100 focus:outline-none focus:ring-0 active:bg-neutral-200"
                      >
                        {form.isSubmitting ? <span>Loading...</span> : <span>Submit</span>}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
