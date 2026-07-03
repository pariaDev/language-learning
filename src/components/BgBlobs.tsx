export default function BackgroundBlobs() {
  return (
    <>
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 md:top-20 md:left-20 h-40 w-40 md:h-80 md:w-80 rounded-full bg-violet-300/30 md:bg-violet-400/35 blur-[80px] md:blur-[120px]" />

        <div className="absolute bottom-10 right-10 md:bottom-20 md:right-20 h-40 w-40 md:h-80 md:w-80 rounded-full bg-indigo-300/30 md:bg-indigo-400/40 blur-[80px] md:blur-[120px]" />

        <div className="absolute top-1/2 left-1/2 h-36 w-36 md:h-72 md:w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/30 md:bg-cyan-300/30 blur-[90px] md:blur-[120px]" />
      </div>
    </>
  );
}
