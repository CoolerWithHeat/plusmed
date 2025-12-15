import React from "react";
import { Spinner } from "./ui/spinner";
import { cn } from "@/lib/utils";

interface FullScreenLoaderProps {
  readonly children?: React.ReactNode;
}

export  function FullScreenLoader(props: FullScreenLoaderProps) {
  return (
    <div
      className={cn(
        "p-5 flex flex-col m-auto justify-center items-center max-w-80 w-full min-h-screen",
        props.children && "min-h-full"
      )}
    >
      <Spinner />
    </div>
  );
}
