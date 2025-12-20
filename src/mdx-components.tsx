import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import * as Twoslash from 'fumadocs-twoslash/ui';
import { ComponentPreview } from "@/components/component-preview"
import { File, Folder, Files } from 'fumadocs-ui/components/files';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    pre: ({ ref: _ref, ...props }) => (
      <CodeBlock {...props}>
        <Pre>{props.children}</Pre>
      </CodeBlock>
    ),
    ComponentPreview,
    File,
    Folder,
    Files,
    ...Twoslash,
    ...components,
  };
}
