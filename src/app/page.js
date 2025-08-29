"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const [online, setOnline] = useState(false);
  const [timer, setTimer] = useState(0);
  const IntervalId = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (online) {
      IntervalId.current = setInterval(() => {
        setTimer(Date.now() - startTimeRef.current);
      }, 10);
    }
    return () => {
      clearInterval(IntervalId.current);
    }
  }, [online]);

  const start = () => {
    setOnline(true);
    startTimeRef.current = Date.now() - timer;
  }

  const stop = () => {
    setOnline(false);
  }

  const reset = () => {
    setTimer(0);
    setOnline(false);
  }

  const properTime = () => {
    let hours = Math.floor(timer / (1000 * 60 * 60));
    let minutes = Math.floor(timer / (1000 * 60) % 60);
    let seconds = Math.floor(timer / (1000) % 60);


    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");


    return ` ${hours} : ${minutes} : ${seconds} `;

  }
  return (



    <div className="min-h-screen text-white flex flex-col justify-center items-center">
      <div className="main-content z-10 flex flex-col justify-around items-center w-[90vw] max-w-[300px] aspect-square bg-white/10 bg-clip-padding backdrop-blur-md border-2 border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all duration-500 ease-in-out p-10 gap-6 rounded-3xl">


        <div className="font-semibold text-6x1 flex flex-col gap-12 justify-center items-center">
          <div className="text-glow text-[24px]">Stopwatch</div>

        </div>
        <div className="z-10 h-[2px] bg-white/10 w-[300px] absolute"></div>
        <div className="flex flex-col justify-center items-center w-200">
          <div className="text-5xl p-6 text-glow font-extralight " >{properTime()}</div>
          <div className=" flex gap-12">
            <button onClick={reset} className="flex justify-center items-center bg-white h-[50px] w-[50px] rounded-full transition-all ease-in-out hover:scale-110 glow-white active:scale-125">
              <Image
                src="/reset-svgrepo-com.svg"
                width={20}
                height={20}
                alt="Repeat"
              />
            </button>
            <button onClick={start} className="flex justify-center items-center bg-white h-[50px] w-[50px] rounded-full transition-all ease-in-out hover:scale-110 glow-white active:scale-125">
              <Image
                className="rotate-180"
                src="/mini-arrow-start-svgrepo-com.svg"
                width={20}
                height={20}
                alt="Repeat"
              />
            </button>
            <button onClick={stop} className="flex justify-center items-center bg-white h-[50px] w-[50px] rounded-full transition-all ease-in-out hover:scale-110 glow-white active:scale-125">
              <Image
                src="/pause-svgrepo-com.svg"
                width={20}
                height={20}
                alt="Repeat"
              />
            </button>
          </div>
        </div>
      </div>
      <Image
        src="/pngtree-detailed-look.jpg"
        fill={true}
        alt="Scenary"
        className="absolute inset-0 object-cover "
      />
    </div>

  );

}


