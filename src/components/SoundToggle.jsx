/* eslint-disable react/prop-types */
import { useSyncExternalStore } from "react";
import { isSoundOn, playSound, setSoundOn, subscribeSound } from "../lib/sound";

const SoundToggle = ({ className = "" }) => {
  const on = useSyncExternalStore(subscribeSound, isSoundOn, () => false);

  const toggle = () => {
    setSoundOn(!on);
    playSound("select"); // silent when just switched off
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Sound effects"
      title={on ? "Sound effects: on" : "Sound effects: off"}
      className={`inline-flex size-10 items-center justify-center rounded-full cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-aqua ${
        on ? "text-aqua" : "text-neutral-400"
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 5 6 9H3v6h3l5 4z" />
        {on ? (
          <path d="M15 9a4 4 0 0 1 0 6M18 6a8.5 8.5 0 0 1 0 12" />
        ) : (
          <path d="m16 9.5 5 5m0-5-5 5" />
        )}
      </svg>
    </button>
  );
};

export default SoundToggle;
