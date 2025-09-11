"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function AudioPage() {
  const audioSrc = "/procellent-song.mp3";
  const coverArt = "/cover-art.jpg";

  return (
    <div className="relative w-full min-h-screen flex justify-center items-center px-4">
      {/* Background Image */}
      <Image
        src={coverArt}
        alt="procellent song cover art"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Headline (pinned near top) */}
      <h1 className="absolute top-50 sm:top-10 lg:top-16 w-full text-center font-bold text-white leading-tight text-lg sm:text-xl md:text-2xl lg:text-4xl px-4">
        The Official Song for the Graduating Class of 2023, Accounting
        Department, University of Jos
      </h1>

      {/* Card (always centered) */}
      <div className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md text-center">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-blue-700">
          Listen & Download
        </h2>

        {/* Audio Player */}
        <audio controls src={audioSrc} className="w-full rounded-lg mb-2" />

        {/* Download Button */}
        <a
          href={audioSrc}
          download
          className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition text-sm sm:text-base"
        >
          <Download className="w-5 h-5" />
          <span>Download</span>
        </a>
      </div>
    </div>
  );
}
