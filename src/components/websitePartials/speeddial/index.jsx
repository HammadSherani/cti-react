/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import { useClickOutside } from "primereact/hooks";
import { Icon } from "@iconify/react";
const SpeedDial = ({imageRef}) => {
  const overlayRef = useRef(null);
  const [active, setActive] = useState();

  useClickOutside(overlayRef, () => {
    setActive(false);
  });
  return (
    <div ref={overlayRef} className="relative">
      <button
        type="button"
        onClick={() => setActive((prev) => !prev)}
        className="h-8 w-8 bg-main text-white flex flex-col justify-center items-center text-lg rounded-full"
      >
        <Icon icon="ic:outline-plus" />
      </button>
      {active && (
        <div className="flex flex-col absolute bottom-12 gap-2 animate-">
          {/* <button
            type="button"
            className="h-8 w-8 bg-main text-white flex flex-col justify-center items-center text-lg rounded-full"
          >
            <Icon icon="mdi:file" />
          </button> */}
          <button
            type="button"
            className="h-8 w-8 bg-main text-white flex flex-col justify-center items-center text-lg rounded-full"
            onClick={() => imageRef.current.click()}
          >
            <Icon icon="material-symbols:image" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SpeedDial;
