import { useId } from "react";

import Icon, { faClose, faExternalLink } from "@/components/Icon";

import Image from "next/image";
import Link from "next/link";

export interface CardProps {
  logo?: string;
  link?: string;
  date: string;
  title: string;
  subtitle?: string;
  location?: string;
  modalable?: boolean;
  children?: React.ReactNode;
}

const meta = "font-mono text-xs uppercase tracking-widest text-base-content/60";
const row = "flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between";

export default function Component(props: CardProps) {
  const id = useId();
  const title = props.link ? (
    <Link href={props.link} target="_blank" rel="noreferrer">
      <h3>
        {props.title} <Icon icon={faExternalLink} className="text-sm" />
      </h3>
    </Link>
  ) : (
    <h3>{props.title}</h3>
  );

  // Certificate tile, the details open in a modal through the native popover (no JavaScript)
  if (props.modalable) {
    const image = <Image alt={props.title} src={props.logo!} width={1000} height={1000} />;

    return (
      <div className="hud flex flex-col gap-1 p-2 [&_h3]:text-base">
        {props.children ? (
          <button popoverTarget={id} className="mb-2 cursor-pointer" aria-label={`Show details of ${props.title}`}>
            {image}
          </button>
        ) : (
          <div className="mb-2">{image}</div>
        )}
        {title}
        <span className={meta}>{props.subtitle}</span>
        <span className={meta}>{props.date}</span>
        {props.children && (
          <div popover="auto" id={id} className="modal">
            <div className="modal-box max-w-2xl border border-primary/40 glow">
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-primary/20 pb-2">
                <h3>{props.title}</h3>
                <button popoverTarget={id} popoverTargetAction="hide" aria-label="Close" className="btn btn-ghost btn-square btn-sm text-primary">
                  <Icon icon={faClose} className="text-xl" />
                </button>
              </div>
              {props.children}
            </div>
            <button popoverTarget={id} popoverTargetAction="hide" aria-label="Close" className="modal-backdrop" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="my-6 flex flex-col gap-4 md:flex-row">
      {props.logo && (
        <figure className="hud p-2 md:basis-1/3">
          <Image alt={props.subtitle ?? props.title} src={props.logo} width={1000} height={1000} />
        </figure>
      )}
      <div className="hud flex flex-1 flex-col gap-1 px-6 py-5">
        <div className={row}>
          {title}
          <span className={meta}>{props.date}</span>
        </div>
        {props.subtitle && (
          <div className={row}>
            <span className="font-semibold">{props.subtitle}</span>
            <span className={meta}>{props.location}</span>
          </div>
        )}
        {props.children && <div className="mt-3 border-t border-primary/20 pt-3">{props.children}</div>}
      </div>
    </div>
  );
}
