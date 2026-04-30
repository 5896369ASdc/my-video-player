"use client";

import { Image } from "@imagekit/next";
import { Video } from "@/types/video";
import Link from "next/link";

interface Props {
  videos: Video[];
}

export default function VideoLibrary({ videos }: Props) {
  const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "";

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <p className="text-gray-400 mb-4">No videos yet</p>
        <Link
          href="/upload"
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
        >
          Upload Video
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {videos.map((video) => (
        <Link key={video.id} href={`/watch/${video.id}`}>

          <div className="group cursor-pointer">

            {/* Thumbnail */}
            <div className="overflow-hidden rounded-xl">
              <Image
                urlEndpoint={urlEndpoint}
                src={
                  video.thumbnailPath ||
                  `${video.filePath}/ik-thumbnail.jpg`
                }
                alt={video.title}
                width={320}
                height={180}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                transformation={[{ width: 320, height: 180 }]}
              />
            </div>

            {/* Info */}
            <div className="mt-3">
              <h3 className="text-white font-semibold text-sm line-clamp-2">
                {video.title}
              </h3>

              <p className="text-gray-400 text-xs mt-1">
                {new Date(video.createdAt).toLocaleDateString()}
              </p>
            </div>

          </div>

        </Link>
      ))}
    </div>
  );
}