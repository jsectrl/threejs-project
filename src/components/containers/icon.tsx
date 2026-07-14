export default function Icon({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <>
      <div className="flex flex-col">
        <div className="flex relative icon bg-gold rounded-full border-4 border-royal text-white">
          {children}
        </div>
        <h2 className={`w-full icon-text text-center text-royal py-2`}>
          {label}
        </h2>
      </div>
    </>
  );
}
