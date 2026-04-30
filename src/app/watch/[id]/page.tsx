import { notFound } from "next/navigation";
import { getVideoById, getAllVideos } from "@/lib/video-storage";
import SimplePlayer from "@/components/video/player/SimplePlayer";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function WatchPage({ params }: Props) {
  const { id } = await params;

  const video = getVideoById(id);
  if (!video) notFound();

  // 🔥 Recommended videos
  const recommended = getAllVideos().filter((v) => v.id !== id).slice(0, 6);

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      
      {/* Back Button */}
      <Link href="/" className="text-blue-400 hover:underline mb-4 inline-block">
        ← Back to Library
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: Video */}
        <div className="lg:col-span-2">
          
          <div className="rounded-xl overflow-hidden">
            <SimplePlayer
              video={video}
              urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!}
            />
          </div>

          {/* Title */}
          <h1 className="text-xl font-bold mt-4">{video.title}</h1>

          {/* Meta */}
          <p className="text-gray-400 text-sm mt-1">
            {new Date(video.createdAt).toLocaleDateString()}
          </p>

          {/* Description */}
          {video.description && (
            <p className="text-gray-300 mt-3">{video.description}</p>
          )}
        </div>

        {/* RIGHT: Recommended */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Up Next</h2>

          <div className="flex flex-col gap-4">
            {recommended.map((v) => (
              <Link key={v.id} href={`/watch/${v.id}`}>

                <div className="flex gap-3 cursor-pointer group">

                  <img
                    src={v.thumbnailPath}
                    className="w-32 h-20 object-cover rounded-lg group-hover:opacity-80"
                  />

                  <div>
                    <h3 className="text-sm font-semibold line-clamp-2">
                      {v.title}
                    </h3>
                    <p className="text-gray-400 text-xs">
                      {new Date(v.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                </div>

              </Link>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}