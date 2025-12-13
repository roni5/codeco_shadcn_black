// app/components/AmbientBackground.tsx
"use client";

export default function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
      aria-hidden="true"
    >
      {/* Blob 1 – soft pink/peach */}
      <div
        className="absolute left-[20%] top-[8%] h-112 w-md rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,192,203,0.40) 0%, rgba(255,192,203,0) 70%)",
          animation: "float1 18s ease-in-out infinite",
        }}
      />

      {/* Blob 2 – soft blue */}
      <div
        className="absolute right-[18%] top-[18%] h-[24rem] w-[24rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(173,216,230,0.35) 0%, rgba(173,216,230,0) 70%)",
          animation: "float2 22s ease-in-out infinite",
          animationDelay: "3s",
        }}
      />

      {/* Blob 3 – soft green */}
      <div
        className="absolute bottom-[8%] left-[10%] h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(152,251,152,0.35) 0%, rgba(152,251,152,0) 70%)",
          animation: "float3 26s ease-in-out infinite",
          animationDelay: "6s",
        }}
      />

      <style jsx global>{`
        @keyframes float1 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-10px, 24px, 0) scale(1.05);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes float2 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(16px, -20px, 0) scale(1.08);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes float3 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-18px, -16px, 0) scale(1.06);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
