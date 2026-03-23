import { EllipsisHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Image from "next/image";

export default function Widget(){
  return (
    <div className="p-3 hidden lg:flex flex-col space-y-4 w-[400px] ps-10">
      <div className="bg-[#EFF3F4]
       text-[#899590] flex h-[44px] items-center space-x-3
       rounded-full pl-5
       ">
        <MagnifyingGlassIcon className="w-[20px] h-[20px]"/>
        <input type="text" placeholder="Search Busy Bee" className="bg-transparent outline-none"/>
      </div>
      <div className="bg-[#EFF3F4]
      rounded-xl p-3
      ">
        <h1
        className="text-xl font-bold mb-2"
        >What's happening?</h1>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="
          flex justify-between
          text-[#536471]
          text-[13px]
          ">
            <span>Trending in United State</span>
            <EllipsisHorizontalIcon
            className="w-[20px]"
            />
          </div>
          <span className="font-bold text-sm">Tech Market Growth Back</span>
          <span className="
          text-[#536471]
          text-xs
          ">240k Bumble</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="
          flex justify-between
          text-[#536471]
          text-[13px]
          ">
            <span>Trending in United State</span>
            <EllipsisHorizontalIcon
            className="w-[20px]"
            />
          </div>
          <span className="font-bold text-sm">Tech Market Growth Back</span>
          <span className="
          text-[#536471]
          text-xs
          ">240k Bumble</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="
          flex justify-between
          text-[#536471]
          text-[13px]
          ">
            <span>Trending in United State</span>
            <EllipsisHorizontalIcon
            className="w-[20px]"
            />
          </div>
          <span className="font-bold text-sm">Tech Market Growth Back</span>
          <span className="
          text-[#536471]
          text-xs
          ">240k Bumble</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="
          flex justify-between
          text-[#536471]
          text-[13px]
          ">
            <span>Trending in United State</span>
            <EllipsisHorizontalIcon
            className="w-[20px]"
            />
          </div>
          <span className="font-bold text-sm">Tech Market Growth Back</span>
          <span className="
          text-[#536471]
          text-xs
          ">240k Bumble</span>
        </div>
         
      </div>

      <div className="bg-[#EFF3F4]
      rounded-xl p-3
      ">
         <h1
        className="text-xl font-bold mb-2"
        >Who to follow?</h1>

        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
              <Image 
          src="/assets/thinh.jpg"
          width={56}
          height={56}
          alt="Profile Picture of me"
          className="w-14 h-14 rounded-full "
          />

          <div className="flex flex-col text-sm">
            <span className="font-bold">Thinh Pham</span>
            <span>@thinhpham.com</span>
          </div>
          
          </div>
          <button className="bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm">Follow</button>
        </div>
        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
              <Image 
          src="/assets/thinh.jpg"
          width={56}
          height={56}
          alt="Profile Picture of me"
          className="w-14 h-14 rounded-full "
          />

          <div className="flex flex-col text-sm">
            <span className="font-bold">Thinh Pham</span>
            <span>@thinhpham.com</span>
          </div>
          
          </div>
          <button className="bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm">Follow</button>
        </div>
        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
              <Image 
          src="/assets/thinh.jpg"
          width={56}
          height={56}
          alt="Profile Picture of me"
          className="w-14 h-14 rounded-full "
          />

          <div className="flex flex-col text-sm">
            <span className="font-bold">Thinh Pham</span>
            <span>@thinhpham.com</span>
          </div>
          
          </div>
          <button className="bg-[#0F1419] text-white w-[72px] h-[40px] rounded-full text-sm">Follow</button>
        </div>
      </div>
    </div>
  )
}