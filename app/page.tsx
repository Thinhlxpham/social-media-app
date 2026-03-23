import CommentModal from "@/components/CommentModal";
import LoadingScreen from "@/components/LoadingScreen";
import PostFeed from "@/components/PostFeed";
import Sidebar from "@/components/Sidebar";
import SignUpPrompt from "@/components/SignUpPrompt";
import Widget from "@/components/Widget";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="text-[#0f1419] min-h-screen max-w-[1400px] mx-auto flex justify-center">
      <Sidebar />
      <PostFeed />
      <Widget />
      
    </div>
    <CommentModal />
    <SignUpPrompt /> 
    <LoadingScreen />
    </>
    
  );
}
