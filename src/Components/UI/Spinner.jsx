export default function Spinner({ size = "md" }) {
  const sizes = {
    sm: "w-3 h-3",
    md: "w-5 h-5",
    lg: "w-8 h-8",
  };

  return (
    <>
      <div
        className={`${sizes[size]} border-3 border-blue-600 border-t-transparent rounded-full animate-spin`}
      ></div>
    </>
  );
}
