'use client'
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()
  const createTree = () =>{
      router.push(`/generate?handle=${text}`)
  }

  const [text, setText] = useState("")
  return (
    <main>
      <section className="bg-[#254f1a] min-h-[50vw] grid grid-cols-2">
        <div className='flex items-center justify-center flex-col ml-[10vw]'>
          <div className='flex flex-col gap-6'>
            <p className='text-yellow-300 font-bold text-7xl '>Everything you are. In one, 
              simple link in bio</p>
            <p className='text-white font-semibold'>
            Join 70M+ people using Linktree for their link in bio. One link to
            help you share everything you create, curate and sell from your
            Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>
          <div className='input flex gap-5 '>
            <input type='text'value={text} onChange={(e)=> setText(e.target.value)}  className='p-4 bg-white border-2 rounded-lg font-medium' placeholder='Enter your handle'/>
            <button className='bg-pink-400 border-1 rounded-lg p-2 font-semibold hover:bg-pink-300 w-auto ' onClick={()=> createTree()}> Claim your Linktree </button>
          </div>
          </div>
        </div >
        <div className='flex items-center justify-center flex-col mr-[10vw]'>
          <Image 
           src="/Home.png" 
           alt="Home illustration" 
           width={600}  
           height={900}
           />
        </div>
      </section>
      <section className="bg-red-500 min-h-[50vw]">
        {/* Now learn next js */}
      </section>
    </main>
  );
}