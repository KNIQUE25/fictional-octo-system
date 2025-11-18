"use client";

import * as React from "react";
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

import { cn } from "./utils";

function AspectRatio({
  ratio = 1,
  children,
  className,
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root> & { ratio?: number }) {
  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      ratio={ratio}
      className={cn("flex w-full", className)}
      {...props}
    >
      {children}
    </AspectRatioPrimitive.Root>
  );
}

export { AspectRatio };
