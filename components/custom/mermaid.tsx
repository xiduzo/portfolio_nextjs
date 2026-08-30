'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';
import clsx from 'clsx';
import { Text } from './text';

/**
 * Renders a Mermaid diagram.
 *
 * Accessibility contract — every diagram must be readable without seeing it:
 * - `caption` is the visible figcaption and the accessible name of the graphic.
 * - `description` is a required prose alternative. It is always in the DOM,
 *   shown as-is until the diagram renders, and afterwards reachable through a
 *   `<details>` toggle. Readers without JavaScript get the description instead
 *   of an empty box.
 */
export function Mermaid(props: Props) {
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const reactId = useId();
  const descriptionId = `${reactId}-description`.replace(/:/g, '');
  const diagramId = `${reactId}-diagram`.replace(/:/g, '');

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const { default: mermaid } = await import('mermaid');
        const styles = getComputedStyle(document.documentElement);
        const token = (name: string, fallback: string) => {
          const value = styles.getPropertyValue(name).trim();
          return value ? `hsl(${value})` : fallback;
        };

        const foreground = token('--foreground', '#0a0a0a');
        const background = token('--background', '#ffffff');
        const muted = token('--muted', '#f5f5f5');
        const border = token('--border', '#e5e5e5');
        const mutedForeground = token('--muted-foreground', '#737373');

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: 'var(--font-mono), ui-monospace, monospace',
          themeVariables: {
            background,
            primaryColor: muted,
            primaryTextColor: foreground,
            primaryBorderColor: foreground,
            secondaryColor: background,
            secondaryTextColor: foreground,
            secondaryBorderColor: border,
            tertiaryColor: background,
            tertiaryTextColor: foreground,
            tertiaryBorderColor: border,
            lineColor: mutedForeground,
            textColor: foreground,
            mainBkg: muted,
            nodeBorder: foreground,
            clusterBkg: background,
            clusterBorder: border,
            titleColor: foreground,
            noteBkgColor: background,
            noteTextColor: foreground,
            noteBorderColor: border,
            edgeLabelBackground: background,
          },
        });

        const { svg: rendered } = await mermaid.render(
          diagramId,
          props.chart.trim()
        );

        if (!cancelled) {
          setSvg(rendered);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    render();

    return () => {
      cancelled = true;
    };
  }, [props.chart, resolvedTheme, diagramId]);

  const rendered = svg !== null && !failed;

  return (
    <figure
      className={clsx(
        'my-24 intersect-once intersect:motion-opacity-in-40 intersect:motion-duration-700',
        props.className
      )}
    >
      {rendered && (
        <div
          role='img'
          aria-label={props.caption}
          aria-describedby={descriptionId}
          className='overflow-x-auto [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full'
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )}
      <figcaption className='mt-4'>
        <Text variant='note' size='sm' motion='none' as='span'>
          {props.caption}
        </Text>
      </figcaption>
      <details className='mt-2' open={!rendered}>
        <summary className='cursor-pointer list-none text-muted-foreground'>
          <Text size='sm' motion='none' as='span' className='italic'>
            Text description
          </Text>
        </summary>
        <Text
          size='sm'
          motion='none'
          id={descriptionId}
          className='mt-2 text-muted-foreground'
        >
          {props.description}
        </Text>
      </details>
    </figure>
  );
}

type Props = {
  /** Mermaid source. */
  chart: string;
  /** Visible caption; says *why* the diagram is shaped this way. */
  caption: string;
  /** Required prose alternative to the diagram. */
  description: string;
  className?: string;
};
