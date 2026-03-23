"use client"

import React, { useEffect, useState } from 'react'
import { Modal } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/redux/store'
import { closeSignUpModal, openSignUpModal } from '@/redux/slices/modalSlice'
import { EyeIcon, EyeSlashIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth } from '@/firebase'
import { signInUser } from '@/redux/slices/userSlice'
function SignUpModal(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handlePassword = () => {
    setShowPassword(prevShowPassword => !prevShowPassword)
  }
  const isOpen = useSelector((state: RootState) => 
    state.modals.signUpModalOpen
  )
  const dispatch: AppDispatch = useDispatch();

  async function handleSignUp(){
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      email,
      password
    )
    await updateProfile(userCredential.user, {
      displayName: name
    })

    dispatch(signInUser({
      name: userCredential.user.displayName,
      username: userCredential.user.email!.split("@")[0],
      email: userCredential.user.email,
      uid: userCredential.user.uid
    }))
  }

  async function handleGuestLogIn(){
      await signInWithEmailAndPassword(auth, "guest12345@gmail.com", "12345678")
      
    }

  useEffect(() => {
   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if(!currentUser) return
      
      dispatch(signInUser({
        name: currentUser.displayName,
  username: currentUser.email!.split("@")[0],
  email: currentUser.email,
  uid: currentUser.uid
      }))
    })
    return unsubscribe
  }, [])
  return (
    <>
     <button onClick={() => dispatch(openSignUpModal())}
            className="w-full h-[48px] md:w-[88px] md:h-[40px] text-md md:text-sm font-bold bg-white rounded-full"
            >Sign up</button>

      <Modal open={isOpen} onClose={() => dispatch(closeSignUpModal())} 
      className="flex justify-center items-center"
      >
        <div className="w-full h-full sm:w-[600px] sm:h-fit bg-white
        sm:rounded-xl outline-none
        ">
          <XMarkIcon 
          className="w-7 mt-5 ms-5 cursor-pointer"
          onClick={() => dispatch(closeSignUpModal())}
          />
            <div className="pt-10 pb-20 px-4 sm:px-20">
                <h1 className="text-3xl font-bold mb-10">Create your account</h1>
                <div className="w-full space-y-5 mb-10">
                  <input
                  className="w-full h-[54px] border border-gray-200
                  outline-none pl-3 rounded-[4px] focus:border-[#F4AF01] transition
                  "
                  type="text" placeholder="Name"
                  onChange={(event) => setName(event.target.value)}
                  value={name}
                  />
                  <input
                  className="w-full h-[54px] border border-gray-200
                  outline-none pl-3 rounded-[4px] focus:border-[#F4AF01] transition
                  "
                  type="email" placeholder="Email"
                  onChange={(event) => setEmail(event.target.value)}
                  value={email}
                  />

                  <div  className="w-full h-[54px] border border-gray-200
                  outline-none rounded-[4px] focus-within:border-[#f3e9d0] transition
                   flex items-center overflow-hidden pr-3">
                       <input
                  className="w-full h-full ps-3 outline-none"
                  type={showPassword ? "text" : "password"} placeholder="Password"
                  onChange={(event) => setPassword(event.target.value)}
                  value={password}
                  />
                  <div onClick={() => handlePassword()} className="w-7 h-7 text-gray-400 cursor-pointer">
                   {showPassword ? <EyeSlashIcon />  : <EyeIcon />}
                  </div>
                 
                  </div>
                 
                </div>
                <button
                className="bg-[#F4AF01] text-white h-[48px] 
                rounded-full shadow-md mb-5 w-full 
                "
                onClick={() => handleSignUp()}
                >
                  Sign up
                </button>
                <span className="mb-5 text-sm text-center block">Or</span>
                <button
                className="bg-[#F4AF01] text-white h-[48px] 
                rounded-full shadow-md w-full
                "
                onClick={() => handleGuestLogIn()}
                >Log In as Guest</button>
            </div>
        </div>
      </Modal>
    </>
  )
}

export default SignUpModal