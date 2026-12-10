const LETTERS = ["I", "M", "P", "A", "C", "T", "A"];

// far-out scatter, in vw/vh-ish px. bigger than before.
const SCATTER = [
  { x: -46, y: -38, r: -32 },
  { x: 28, y: -52, r: 24 },
  { x: -44, y: 18, r: 40 },
  { x: 38, y: -26, r: -20 },
  { x: -34, y: 44, r: 30 },
  { x: 48, y: 30, r: -38 },
  { x: 18, y: 52, r: 22 },
];

const App = () => {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] text-[#FF6B1A]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#141414_0%,#0A0A0A_70%)]"
      />

      <div className="relative flex flex-col items-center">
        <div
          className="flex gap-1.5 sm:gap-3"
          style={{ perspective: "1000px" }}
        >
          {LETTERS.map((letter, i) => {
            const s = SCATTER[i];
            return (
              <div
                key={i}
                className="tile flex h-10 w-10 items-center justify-center border border-[#FF6B1A]/30 bg-[#0F0F0F] text-sm font-light min-[360px]:h-12 min-[360px]:w-12 min-[360px]:text-base sm:h-16 sm:w-16 sm:text-xl md:h-24 md:w-24 md:text-3xl"
                style={
                  {
                    "--sx": `${s.x}vw`,
                    "--sy": `${s.y}vh`,
                    "--sr": `${s.r}deg`,
                    "--delay": `${i * 0.15}s`,
                  } as React.CSSProperties
                }
              >
                {letter}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center">
          <span className="rule block h-px bg-[#FF6B1A]" />
          <p className="tag mt-6 text-[10px] tracking-[0.5em] uppercase text-[#FF6B1A]/60">
            Coming soon
          </p>
        </div>
      </div>
    </main>
  );
};
export default App;
