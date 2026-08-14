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
        <div className="flex relative rounded-full border-4 icon">
          {children}
        </div>
        <h2 className={`w-full icon-text text-center text-royal py-2`}>
          {label}
        </h2>
      </div>
    </>
  );
}
