import { siteConfig } from '@/lib/site.config'
import { assetPath } from '@/lib/assetPath'

// Site header for the pages Next renders (policies, 404). It mirrors the
// charity's own mark and name so those pages read as part of this site, not
// as the FFC template. Plain links: the home page is static HTML in public/.
export default function BrandBar() {
  return (
    <header className="lll-brand-bar">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href={assetPath('/')} className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath('/wp-content/uploads/2017/11/cropped-icon2-trans-192x192.png')}
            alt=""
            width={40}
            height={40}
          />
          <span className="lll-brand-name text-[20px] md:text-[24px]">{siteConfig.name}</span>
        </a>
        <a href={assetPath('/')} className="text-[15px] underline underline-offset-4">
          Home
        </a>
      </div>
    </header>
  )
}
