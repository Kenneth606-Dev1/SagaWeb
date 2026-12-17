import { Info } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { HeritageItem } from "@/data/heritageData";

type Props = { item: HeritageItem | null; onClose: () => void };

export function InfoModal({ item, onClose }: Props) {
  const classification = item
    ? "chapter" in item
      ? "LOẠI HÌNH NGHỆ THUẬT"
      : "NHẠC CỤ TRUYỀN THỐNG"
    : "";

  return (
    <Dialog open={item !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl border-gold/50 bg-charcoal p-6 text-ivory sm:p-8">
        {item && (
          <>
            <DialogHeader className="text-left">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-gold uppercase">
                <Info className="h-3.5 w-3.5" />
                {classification} · TRẠM {item.code}
              </p>
              <DialogTitle className="font-display text-2xl text-ivory sm:text-3xl">
                {item.name}
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed text-ivory/80">
                {item.infoDescription}
              </DialogDescription>
            </DialogHeader>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
