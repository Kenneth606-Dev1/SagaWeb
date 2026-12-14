import { ExternalLink } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { HeritageItem } from "@/data/heritageData";
import { useUi } from "@/lib/i18n";
import { extractYouTubeId } from "@/lib/youtube";

type Props = { item: HeritageItem | null; onClose: () => void };

export function MvModal({ item, onClose }: Props) {
  const ui = useUi();
  const id = item ? extractYouTubeId(item.youtube) : null;
  return (
    <Dialog open={item !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl border-gold/50 bg-charcoal p-5 text-ivory sm:p-6">
        {item && (
          <>
            <DialogHeader>
              <p className="text-[11px] tracking-[0.25em] text-gold uppercase">{item.name}</p>
              <DialogTitle className="font-display text-2xl text-ivory">{item.work}</DialogTitle>
              <DialogDescription className="text-ivory/70">{item.artist}</DialogDescription>
            </DialogHeader>
            <div className="aspect-video w-full overflow-hidden border border-gold/30 bg-charcoal">
              {id ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                  title={`${item.work} – ${item.artist}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <p className="flex h-full items-center justify-center text-sm text-ivory/70">
                  {ui.modal.invalidUrl}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ivory/60">{ui.modal.fallbackHint}</p>
              <a
                href={item.youtube.replace(/^http:/, "https:")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-charcoal"
              >
                <ExternalLink className="h-4 w-4" />
                {ui.modal.openYoutube}
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
