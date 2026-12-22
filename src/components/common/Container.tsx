import React, { type PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

function Container(props: PropsWithChildren<{ classes?: string }>) {
  return (
    <div className={twMerge("w-full h-fit mb-8 px-4", props.classes)}>
      {props.children}
    </div>
  );
}

export default Container;
