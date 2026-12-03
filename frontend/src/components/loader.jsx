import { TailSpin } from "react-loader-spinner";

function Loader({ fullscreen = true }) {
  const size = fullscreen ? 80 : 20;

  return (
    <div
      className={`flex items-center justify-center ${
        fullscreen ? "min-h-screen w-full" : ""
      }`}
    >
      <TailSpin
        height={size}
        width={size}
        color="#ff5a5f"
        ariaLabel="tail-spin-loading"
        visible
      />
    </div>
  );
}

export default Loader;
