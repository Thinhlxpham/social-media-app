"use client"

import { CalendarIcon, ChartBarIcon, FaceSmileIcon, MapPinIcon, PhotoIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Post from "./Post";
import { useState } from "react";
import { addDoc, arrayUnion, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "@/firebase";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { closeCommentModal, openLogInModal } from "@/redux/slices/modalSlice";

interface PostInputProp {
  insideModal?: boolean
}

export default function PostInput({insideModal}: PostInputProp){
  const [text, setText] = useState('')
  const user = useSelector((state: RootState) => state.user)
  const commentDetail = useSelector((state: RootState) => state.modals.commentPostDetails)
  const dispatch = useDispatch()
  async function sendPost(){
    if(!user.username){
      dispatch(openLogInModal())
      return
    }
    await addDoc(collection(db, "posts"), {
      text: text,
      name: user.name,
      username: user.username,
      timestamp: serverTimestamp(),
      likes: [],
      comments: []

    })
    setText('')
  }


  async function sendComment(){
    const postRef = doc(db, 'posts', commentDetail.id)

    await updateDoc(postRef, {
      comments: arrayUnion({
        name: user.name,
        username: user.username,
        text: text
      })
    })
    setText('')
    dispatch(closeCommentModal())
  }
  return (

    <div className="flex space-x-5 p-3 border-b border-gray-100">
    <Image 
      src={!insideModal ? '/assets/busybee-logo2.png' : '/assets/profile-pic.png'}
      width={44}
      height={44}
      alt={!insideModal ? "Logo" : "Profile"}
      className="w-11 h-11 z-10 bg-white"
      />
      <div className="w-full">
        <textarea 
        className="resize-none outline-none w-full min-h-[50px] text-lg" 
        placeholder={!insideModal ? "What's happending?": "Send your reply"}
        onChange={(event) => setText(event.target.value)}
        value={text}
        />
      
      <div className="flex justify-between pt-5 border-t border-gray-100">
        <div className="flex space-x-1.5">
          <PhotoIcon className="w-[22px] h-[22px] text-[#F4AF01] cursor-pointer"/>
          <ChartBarIcon className="w-[22px] h-[22px] text-[#F4AF01] cursor-pointer"/>
          <FaceSmileIcon className="w-[22px] h-[22px] text-[#F4AF01] cursor-pointer"/>
          <CalendarIcon className="w-[22px] h-[22px] text-[#F4AF01] cursor-pointer"/>
          <MapPinIcon className="w-[22px] h-[22px] text-[#F4AF01] cursor-pointer"/>

        </div>
        <button 
        className="bg-[#F4AF01] w-[80px] h-[36px] rounded-full text-white font-medium cursor-pointer
         shadow-md mt-2 text-sm disabled:bg-opacity-60"
         disabled={!text}
        onClick={() =>insideModal ? sendComment() : sendPost()}
         >Bumble</button>
      </div>
      </div>
      
    </div>
  )
}

