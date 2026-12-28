import Header from "./Header";

const snowflakes = [
  { left: "4%", duration: "7s", delay: "0s", size: "text-xl" },
  { left: "12%", duration: "10s", delay: "-2s", size: "text-sm" },
  { left: "21%", duration: "8s", delay: "-4s", size: "text-lg" },
  { left: "30%", duration: "12s", delay: "-1s", size: "text-2xl" },
  { left: "39%", duration: "9s", delay: "-3s", size: "text-base" },
  { left: "48%", duration: "11s", delay: "-5s", size: "text-lg" },
  { left: "57%", duration: "7.5s", delay: "-1.5s", size: "text-sm" },
  { left: "66%", duration: "9.5s", delay: "-3.5s", size: "text-xl" },
  { left: "75%", duration: "8.5s", delay: "-0.5s", size: "text-base" },
  { left: "84%", duration: "11.5s", delay: "-2.5s", size: "text-lg" },
  { left: "92%", duration: "8.8s", delay: "-1.8s", size: "text-sm" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative flex flex-col items-center justify-between pt-8 pb-6 min-h-[calc(100vh-80px)] w-full overflow-hidden bg-[#bf0b13] text-center px-4">
        
        {/* كود حركة الثلج */}
        <style>{`
          @keyframes snowFallDirect {
            0% {
              transform: translateY(-10vh) translateX(0px) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 1;
            }
            100% {
              transform: translateY(100vh) translateX(20px) rotate(360deg);
              opacity: 0;
            }
          }
        `}</style>

        {/* طبقة تساقط الثلج */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {snowflakes.map((flake, i) => (
            <span
              key={i}
              className={`absolute -top-10 text-white/90 select-none ${flake.size}`}
              style={{
                left: flake.left,
                animation: `snowFallDirect ${flake.duration} linear ${flake.delay} infinite`,
              }}
            >
              ❄
            </span>
          ))}
        </div>

        {/* العنوان في الأعلى */}
        <h1 className="relative z-10 text-5xl md:text-7xl font-bold tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
          Welcome to Gomerry!
        </h1>

        {/* صورة بابا نويل مرفوعة قليلاً لإفساح مساحة للجملة في الأسفل */}
        <img
          src="/christems-frontend/images/santa.jpg"
          alt="Santa Claus"
          className="absolute bottom-14 left-1/2 -translate-x-1/2 h-[82%] w-auto max-w-none object-contain pointer-events-none select-none"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 88%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />

        {/* الجملة الوصفية أسفل عربة السانتا */}
        <p className="relative z-10 text-base md:text-xl font-medium tracking-wider text-amber-100/95 drop-shadow max-w-2xl">
          Your one-stop festive shop for all your Christmas gifts.
        </p>

      </main>
    </>
  );
}
