import React, { type HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

function BGImage(props: { url: string; classes?: string }) {
  return (
    <div
      style={{
        background: `linear-gradient(to top, hsla(230, 80%, 40%, .6), hsla(240, 60%, 10%, .1)) center / cover, url(${props.url}) top right / cover fixed`,
      }}
      className={twMerge("absolute inset-0 z-[-1] bg-top-right", props.classes)}
    />
  );
}

export default BGImage;
