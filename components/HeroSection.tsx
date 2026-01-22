import Link from 'next/link'
import React from 'react'
import { Spotlight } from './ui/Spotlight'
import { Button } from "./ui/Movingborders"
        
function HeroSection() {
  return (
    <div className="h-auto md:h-[40rem] w-full bg-black rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />
      <div className="relative z-10 h-full text-center justify-center flex flex-col px-4 items-center">
        <h1 className="text-4xl md:text-7xl font-bold text-white justify-center">
      Master the art of music
    </h1>

    <p className="mt-4 max-w-2xl text-neutral-300">
      Dive into our comprehensive music courses and transform your musical journey. Whether you are a beginner or an advanced musician, we have something for everyone. Join us and elevate your skills today!
    </p>
    <div className="mt-4">
      <Link href={"/courses"}>
        <Button>Explore Courses</Button>
      </Link>
    </div>
  </div>
  </div>
    )
}
export default HeroSection