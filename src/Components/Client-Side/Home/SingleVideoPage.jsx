export default function SingleVideoPage() {
  return (
    <div className="w-full  md:pt-20 bg-white flex items-center justify-center">
      <video
        src="https://res.cloudinary.com/dbfxackqf/video/upload/v1796057431/WhatsApp_Video_2026-11-30_at_9.43.52_PM.mp4"
        controls
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-70 md:h-full px-5 object-contain md:object-cover md:px-20"
      />
    </div>
  );
}