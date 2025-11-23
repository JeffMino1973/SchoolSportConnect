interface VideoPlayerProps {
  videoUrl: string;
  title?: string;
}

export function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  return (
    <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
      <iframe
        src={videoUrl}
        title={title || "Video demonstration"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
        data-testid="video-player"
      />
    </div>
  );
}
