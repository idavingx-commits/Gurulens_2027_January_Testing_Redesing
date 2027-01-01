import { Icon } from "@/components/ui/icons";

export function VideoPlaceholder({
  title,
  caption,
  posterSrc,
  videoSrc,
  silent = true,
}: {
  title: string;
  caption: string;
  posterSrc: string;
  videoSrc: string;
  silent?: boolean;
}) {
  return (
    <figure className="overflow-hidden rounded-[28px] bg-ink-900 text-white shadow-[0_20px_50px_rgba(10,27,61,0.16)]">
      <div className="relative aspect-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={posterSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-brand-700 shadow-lg">
            <Icon name="play" size={26} />
          </span>
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wide text-ink-700 uppercase">
          Placeholder · footage pending
        </span>
      </div>
      <figcaption className="space-y-1 px-5 py-4">
        <p className="text-base font-bold">{title}</p>
        <p className="text-sm text-white/70">{caption}</p>
        <p className="text-[11px] text-white/50">
          Poster: <code>{posterSrc}</code>
          <br />
          Video slot: <code>{videoSrc}</code>
          {silent ? " · silent, no autoplay audio" : null}
        </p>
      </figcaption>
    </figure>
  );
}
