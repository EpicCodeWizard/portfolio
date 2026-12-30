import avif160 from "./portrait/160.avif"
import avif240 from "./portrait/240.avif"
import avif320 from "./portrait/320.avif"
import avif360 from "./portrait/360.avif"
import avif480 from "./portrait/480.avif"
import avif640 from "./portrait/640.avif"
import webp160 from "./portrait/160.webp"
import webp240 from "./portrait/240.webp"
import webp320 from "./portrait/320.webp"
import webp360 from "./portrait/360.webp"
import webp480 from "./portrait/480.webp"
import webp640 from "./portrait/640.webp"
import jpg480 from "./portrait/480.jpg"

// importing the files puts a content hash in each URL, so a new photo never hits a stale cache
const srcSet = (images: { src: string; width: number }[]) => images.map(({ src, width }) => `${src} ${width}w`).join(", ")
const avif = srcSet([avif160, avif240, avif320, avif360, avif480, avif640])
const webp = srcSet([webp160, webp240, webp320, webp360, webp480, webp640])

// matches the .portrait widths in globals.css; the files cover 1x to 4x screens
const sizes = "(max-width: 860px) 120px, 160px"

export function Portrait() {
  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img className="portrait" src={jpg480.src} width={160} height={160} alt="Portrait of Sarvesh Madullapalli" fetchPriority="high" decoding="async" />
    </picture>
  )
}
