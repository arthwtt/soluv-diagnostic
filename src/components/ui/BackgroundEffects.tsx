export const BackgroundEffects = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg-primary">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#05040a_0%,#090711_48%,#040308_100%)]" />
      <div className="bg-grid opacity-25" />
      <div className="bg-mesh" />
      <div className="absolute left-[-10%] top-[10%] h-72 w-72 rounded-full bg-purple-core/8 blur-[160px]" />
      <div className="absolute right-[-12%] top-[18%] h-80 w-80 rounded-full bg-red-accent/8 blur-[180px]" />
    </div>
  );
};
