import Image from "next/image"

import { ComponentPreviewTabs } from "@/components/component-preview-tab"
import * as Blocks from "@/blocks"

export function ComponentPreview({
  name,
  type,
  className,
  align = "center",
  chromeLessOnMobile = false,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  align?: "center" | "start" | "end"
  description?: string
  type?: "block" | "component" | "example"
  chromeLessOnMobile?: boolean
}) {
  const Component = Blocks[name as keyof typeof Blocks]

  if (!Component) {
    return (
      <p className="text-muted-foreground mt-6 text-sm">
        Component{" "}
        <code className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm">
          {name}
        </code>{" "}
        not found in registry.
      </p>
    )
  }
  
  if (type === "block") {
    return (
      <div className="relative w-full h-150 overflow-hidden rounded-md border md:-mx-1">
        <iframe
          src={`/view/${name}`}
          className="w-full h-150"
          style={{ border: 0 }}
        />
      </div>
    )
  }

  return (
    <ComponentPreviewTabs
      className={className}
      align={align}
      component={<Component />}
      chromeLessOnMobile={chromeLessOnMobile}
      {...props}
    />
  )
}