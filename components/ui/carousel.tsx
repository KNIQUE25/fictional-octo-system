"use client";

import * as React from "react";

import { cn } from "./utils";

function Carousel({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="carousel" className={cn("relative w-full", className)} {...props}>
      {children}
    </div>
  );
}

export { Carousel };
