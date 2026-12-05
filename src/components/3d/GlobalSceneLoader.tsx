"use client";

import dynamic from "next/dynamic";

const GlobalScene = dynamic(() => import("./GlobalScene"), {
  ssr: false,
});

export default function GlobalSceneLoader() {
  return <GlobalScene />;
}
