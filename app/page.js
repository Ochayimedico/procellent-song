"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function AudioPage() {
  const audioSrc = "/procellent-song.mp3";
  const coverArt = "/cover-art.jpg";

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-2.5 ">
      {/* Background Image */}
      <Image
        src={coverArt}
        alt="procellent song cover art"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Foreground Content */}
      <div className="w-[80%] flex justify-center items-center flex-col">
        <h1 className="mb-8 w-[80%] text-white font-bold lg:text-[3.25rem] md:text-[2.25rem] sm:text-[1.5rem] leading-[1em] text-center ">
          The Official Song for the Graduating Class of 2023, Accounting
          Department, University of Jos
        </h1>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <h1 className="text-2xl font-bold mb-6 text-gray-800">
            Listen & Download
          </h1>

          {/* Audio Player */}
          <audio controls src={audioSrc} className="w-full rounded-lg mb-4" />

          {/* Download Button */}
          <a
            href={audioSrc}
            download
            className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
          >
            <Download className="w-5 h-5" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </div>
  );
}
