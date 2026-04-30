import VideoLibrary from "@/components/video/VideoLibrary";
import { getAllVideos } from "@/lib/video-storage";

export default function Home() {
  const videos = getAllVideos(); // ✅ REQUIRED

  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">🎬 Video Library</h1>
      </div>

      <div className="h-[1px] bg-gray-800" />

      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <p className="text-gray-400 mb-4 text-lg">
            No videos uploaded yet
          </p>
        </div>
      ) : (
        <VideoLibrary videos={videos} />
      )}
    </div>
  );
}