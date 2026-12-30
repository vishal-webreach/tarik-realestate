import { getImage } from "astro:assets";
import crest from "../assets/branding/crest.png";
import wordmark from "../assets/branding/wordmark.png";
import brokerLogo from "../assets/branding/kellerwilliams_realty_united_logo.png";

export interface LogoImage {
  src: string;
  width: number;
  height: number;
}

// The source logo files are print-sized (up to 3135px wide) but are shown at
// roughly 36px tall, so serve small webp copies at 3x for sharp retina display.
async function resize(image: ImageMetadata, height: number): Promise<LogoImage> {
  const width = Math.round((image.width / image.height) * height);
  const { src } = await getImage({ src: image, width, height, format: "webp", quality: 85 });
  return { src, width, height };
}

export async function getLogos() {
  const [crestImage, wordmarkImage, brokerImage] = await Promise.all([
    resize(crest, 108),
    resize(wordmark, 96),
    resize(brokerLogo, 96),
  ]);
  return { crest: crestImage, wordmark: wordmarkImage, broker: brokerImage };
}
