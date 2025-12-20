import { notFound } from "next/navigation"

import * as Blocks from "@/blocks"
import { ComponentPreview } from "./component-preview"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams() {
  return Object.keys(Blocks).map(name => ({ name }))
}

export default async function BlockPage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const Component = Blocks[name as keyof typeof Blocks]

  if (!Component) return notFound()

  return (
    
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <ComponentPreview>
          <Component />
        </ComponentPreview>
      </div>
    </div>
  )
}
