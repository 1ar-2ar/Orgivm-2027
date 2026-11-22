export default function VideoBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover"
      >
        <source src="/videos/Orgivm-background2.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/85" />
    </div>
  );
}
