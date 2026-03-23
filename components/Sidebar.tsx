import type {JSX} from 'react'
import { 
  HomeIcon,
  HashtagIcon,
  BellIcon,
  InboxIcon,
  BookmarkIcon,
  UserIcon,
  EllipsisHorizontalCircleIcon
} from "@heroicons/react/24/outline"
import Image from 'next/image'

import SignBarUserInfo from './SignBarUserInfo'

export default function Sidebar(){
  
  
  return (
    <nav className="h-screen hidden sm:flex flex-col p-3 sticky top-0 xl:ml-20
    xl:mr-10
    ">
      <div className="relative h-screen flex flex-col ">
          <div className="py-3">
        <Image src={'/assets/busybee-logo2.png'} width={48} height={48} alt="Logo" />
      </div>
      <ul>
        <SidebarLink Icon={HomeIcon} text="Home"/>
        <SidebarLink Icon={HashtagIcon} text="Explore"/>
        <SidebarLink Icon={BellIcon} text="Notifications"/>
        <SidebarLink Icon={InboxIcon} text="Bookmarks"/>
        <SidebarLink Icon={BookmarkIcon} text="Messages"/>
        <SidebarLink Icon={UserIcon} text="Profile"/>
        <SidebarLink Icon={EllipsisHorizontalCircleIcon} text="More"/>
        <button className="hidden xl:block
         bg-[#F4AF01] w-[200px] h-[52px] rounded-full text-white font-medium cursor-pointer
         shadow-md mt-2
         ">
          Bumble
        </button>
      </ul>
     <SignBarUserInfo />
      </div>
      
    </nav>
  )
}

interface SidebarProps {
  text: string,
  Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
    title?: string;
    titleId?: string;
} & React.RefAttributes<SVGSVGElement>>
}

function SidebarLink({text, Icon}: SidebarProps): JSX.Element{
  return (
    <li className="flex items-center space-x-3 text-xl mb-2 p-2.5">
      <Icon className="h-7"/>
      <span className="hidden xl:block">{text}</span>
      </li>
       
  )
}