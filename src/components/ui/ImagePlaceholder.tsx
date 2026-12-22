import React, { type PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

function ImagePlaceholder(
  props: PropsWithChildren<{
    placeholderClasses?: string;
    text: string;
    children?: HTMLImageElement;
  }>,
) {
  if (!props.children) {
    return (
      <div
        className={twMerge(
          `p-5 bg-amber-100 rounded-xl border-2 border-amber-300 flex flex-col items-center justify-center`,
          props.placeholderClasses,
        )}
      >
        <p>{props.text}</p>
      </div>
    );
  }

  return <>{props.children}</>;
}

export default ImagePlaceholder;
