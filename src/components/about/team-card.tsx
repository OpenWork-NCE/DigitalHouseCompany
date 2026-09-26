import { UserRound } from "lucide-react";
import Image from "next/image";
import { cardStatic } from "@/components/page/shared";
import type { ImageAsset } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

/**
 * A team member: a generic avatar (UserRound, 40px, on a 96px --accent-soft
 * disc) until the registry entry gets a photo, which then takes its place.
 */
export function TeamCard({
  name,
  role,
  photo,
  linkedin,
  linkedinLabel,
}: {
  name: string;
  role: string;
  photo?: ImageAsset;
  linkedin?: string;
  linkedinLabel: string;
}) {
  return (
    <div className={cn(cardStatic, "h-full p-5")}>
      <span className="relative grid size-24 place-items-center overflow-hidden rounded-full border border-line bg-accent-soft text-accent-text">
        {photo ? (
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <UserRound aria-hidden="true" className="size-10" strokeWidth={1.5} />
        )}
      </span>
      <h3 className="mt-4.5 type-h3 text-ink">{name}</h3>
      <p className="mt-1 text-ink-muted">{role}</p>
      {linkedin ? (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener"
          className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-accent-text hover:underline"
        >
          {linkedinLabel}
        </a>
      ) : null}
    </div>
  );
}
