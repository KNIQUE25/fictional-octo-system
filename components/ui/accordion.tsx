import * as React from "react";

import { cn } from "./utils";

function Accordion({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion" className={cn("w-full", className)} {...props} />;
}

export { Accordion };
