import { BriefcaseIcon } from 'lucide-react';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import Image from 'next/image'

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const base = baseOptions();


  return (
    <DocsLayout 
      {...base}
      tree={source.pageTree} 
      githubUrl={"https://github.com/BttrLabs/blocks"}
      themeSwitch={{ mode: "light-dark-system" }}
      tabMode={"auto"}
      links={[
        {
          icon: <BriefcaseIcon />,
          text: 'Work With Us',
          url: 'https://bttr.sh',
          // secondary items will be displayed differently on navbar
          secondary: false,
        },
      ]}
      sidebar={{
        tabs: {
          transform(option, node) {
            const meta = source.getNodeMeta(node);
            if (!meta || !node.icon) return option;

            const color = `var(--${meta.path.split('/')[0]}-color, var(--color-fd-foreground))`;

            return {
              ...option,
              icon: (
                <div
                  className="[&_svg]:size-full rounded-lg size-full text-(--tab-color) max-md:bg-(--tab-color)/10 max-md:border max-md:p-1.5"
                  style={
                    {
                      '--tab-color': color,
                    } as object
                  }
                >
                  {node.icon}
                </div>
              ),
            };
          },
        },
      }}
      nav={{
        ...base.nav,
        title: (
          <div className="flex items-center gap-2">
            <Image
              src="/images/bttr-black.svg"
              alt="BTTR"
              width={100}
              height={100}
              className="block dark:hidden max-h-4 w-auto"
            />
            <Image
              src="/images/bttr-white.svg"
              alt="BTTR"
              width={100}
              height={100}
              className="hidden dark:block max-h-4 w-auto"
            />
            <span className="font-medium in-[.uwu]:hidden max-md:hidden">
              BTTR Blocks
            </span>
          </div>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
