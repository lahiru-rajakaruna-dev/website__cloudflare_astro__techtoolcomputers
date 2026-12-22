import type { Build } from "@/types/build";
import BuildArt from "./BuildArt";

/** The build's photo, or a drawn PC while it has none. Fills whatever box it is placed in. */
export default function BuildPicture({ build }: { build: Build }) {
  if (build.imageUrl) {
    return (
      <img
        src={build.imageUrl}
        alt={build.imageAlt ?? build.title}
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
      />
    );
  }

  return <BuildArt accent={build.accent} />;
}
