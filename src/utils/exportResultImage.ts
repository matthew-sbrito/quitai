import { toBlob } from "html-to-image";
import { downloadBlob } from "./downloadBlob";

export const SUPPORTS_SHARE =
  typeof navigator !== "undefined" && typeof navigator.share === "function";

async function generateImageBlob(node: HTMLDivElement): Promise<Blob | null> {
  await document.fonts.ready;

  return toBlob(node, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: "#1b1611",
  });
}

export async function saveResultImage(
  node: HTMLDivElement | null,
  filename: string,
): Promise<void> {
  if (!node) return;

  const blob = await generateImageBlob(node);

  if (blob) {
    downloadBlob(blob, filename);
  }
}

export async function shareResultImage(
  node: HTMLDivElement | null,
  filename: string,
): Promise<void> {
  if (!node) return;
  const blob = await generateImageBlob(node);

  if (!blob) return;

  const file = new File([blob], filename, { type: "image/png" });
  const canShare = navigator.canShare?.({ files: [file] });

  if (!canShare) {
    downloadBlob(blob, filename);
    return;
  }

  try {
    await navigator.share({
      files: [file],
      title: "Simulação Quitaí",
      text: "Veja minha simulação de financiamento imobiliário no Quitaí.",
    });
  } catch (error) {
    if ((error as DOMException)?.name !== "AbortError") throw error;
  }
}
