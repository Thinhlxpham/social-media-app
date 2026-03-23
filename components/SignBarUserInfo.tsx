"use client"

import { auth } from "@/firebase"
import { closeLogInModal, closeSignUpModal } from "@/redux/slices/modalSlice"
import { signOutUser } from "@/redux/slices/userSlice"
import { AppDispatch, RootState } from "@/redux/store"
import { Modal } from "@mui/material"
import { signOut } from "firebase/auth"
import Image from "next/image"
import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"


export default function SignBarUserInfo(){
  
  
  const dispatch: AppDispatch = useDispatch()
  const user = useSelector((state: RootState) => 
    state.user
  )

  const [open, setOpen] = useState(false)
  

  async function handleSignOut(){
      await signOut(auth)
      dispatch(signOutUser())
      dispatch(closeSignUpModal())
      dispatch(closeLogInModal())
      setOpen(false)
    }

  return (
    <>
      <div className="absolute bottom-3 flex items-center justify-start
          space-x-2 hover:bg-gray-500 hover:bg-opacity-10 rounded-full xl:p-3 xl:pe-6 
          transition cursor-pointer w-fit xl:w-[240px]"
          onClick={() => setOpen(true)}
      >
        <Image 
          src={'/assets/profile-pic.png'}
          width={36}
          height={36}
          alt="Profile Picture"
          className="w-9 h-9"
        />

        <div className="hidden xl:flex flex-col text-sm max-w-40">
          <span className="whitespace-nowrap text-ellipsis overflow-hidden font-bold">{user?.name || 'Guest'}</span>
          <span className="whitespace-nowrap text-ellipsis overflow-hidden text-gray-500">@{user?.email || 'guest'}</span>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} className="flex justify-center items-center ">
        <div className="bg-white rounded-xl p-4 w-64 shadow-lg outline-none">
          <div className="mb-3">
            <p className="text-lg font-semibold">Account</p>
          </div>

          <ul className="space-y-2">
            <li className="border-b pb-2 hover:bg-gray-300 cursor-pointer">Profile</li>
            <li>
              <button
                onClick={handleSignOut}
                className="w-full text-left text-red-600 hover:text-red-700 hover:bg-gray-300 cursor-pointer"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </Modal>
    </>
  )
}