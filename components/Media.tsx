"use client";
import { useState } from "react";
import type { Project } from "@/constants/projects";
import { labels } from "@/constants/labels";

type Props = Pick<Project, "name" | "video" | "poster">;

export default function Media({ name, video, poster }: Props) {
  const [state, setState] = useState<"idle" | "playing" | "failed">("idle");
  return (
    <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-2xl border border-white/10 bg-black">
      {video && state === "playing" ? (
        <video
          aria-label={name + " · " + video.description}
          className="absolute inset-0 size-full"
          controls
          playsInline
          autoPlay
          src={video.src}
          onPlay={(event) =>
            document.querySelectorAll("video").forEach((v) => {
              if (v !== event.currentTarget) v.pause();
            })
          }
          onError={() => setState("failed")}
        >
          {video.captions && (
            <track
              kind="captions"
              src={video.captions}
              srcLang="en"
              label="English"
              default
            />
          )}
        </video>
      ) : (
        <>
          <img
            className="absolute inset-0 size-full object-cover"
            width="800"
            height="450"
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
          />
          {video && (
            <>
              <a
                className="play"
                aria-label={
                  name +
                  " · " +
                  (state === "failed" ? labels.retry : video.button)
                }
                href={video.src}
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  setState("playing");
                }}
              >
                <span aria-hidden="true">▶</span>
                {state === "failed" ? labels.retry : video.button}
              </a>
              <small className="absolute bottom-2 left-3 rounded bg-black/70 px-2 py-0.5 text-xs sm:bottom-4 sm:text-sm">
                {video.description}
              </small>
            </>
          )}
        </>
      )}
    </div>
  );
}
