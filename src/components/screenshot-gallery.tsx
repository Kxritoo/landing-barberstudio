import { Content } from "@radix-ui/react-dialog";
import { Expand, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function ScreenshotGallery({ images, label }: { images: Screenshot[]; label: string }) {
  return (
    <div className="screenshot-space screenshot-gallery" aria-label={label}>
      {images.map((image) => (
        <div className="screenshot-item" key={image.src}>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" className="screenshot-trigger" aria-label={`Ampliar: ${image.alt}`}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
            </Button>
          </DialogTrigger>
          <span className="screenshot-hint"><Expand aria-hidden="true" />Toca para ampliar</span>
          <DialogPortal>
            <DialogOverlay className="screenshot-overlay" />
            <Content className="screenshot-lightbox" aria-describedby={undefined}>
              <DialogTitle className="sr-only">{image.alt}</DialogTitle>
              <DialogClose asChild>
                <Button variant="secondary" size="icon" className="screenshot-close" aria-label="Cerrar vista ampliada" title="Cerrar vista ampliada">
                  <X aria-hidden="true" />
                </Button>
              </DialogClose>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
            </Content>
          </DialogPortal>
        </Dialog>
        </div>
      ))}
    </div>
  );
}