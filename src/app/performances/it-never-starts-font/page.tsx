"use client"
import Link from "next/link";

import {Baskervville, Crimson_Text } from "next/font/google";
import poster from '../../../../public/assets/performances/it-never-starts-font/poster.jpg'

const BaskervvilleFont = Baskervville({ subsets: ['latin'],   style: ['normal', 'italic'], weight: "400" })

const CrimsonFont = Crimson_Text({ subsets: ['latin'], weight: "400" })

export default function ItNeverStartsFont() {
  return (
      <div className="performances-container">
          <div className="vimeo-container">
              <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={poster.src}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
              >
                  <source src="/assets/performances/it-never-starts-font/it-never-starts.mp4" type="video/mp4" />
              </video>
          </div>

          <div className={`description ${BaskervvilleFont.className}`}>
              <h2 className={CrimsonFont.className}>It never starts, Thus, It never ends,<br />Font de la Mare de Déu.</h2>
              <p className="body">
                  Part two of the series It never starts, Thus, It never ends.
                  <br /><br />
                  In the performance I place white alabaster stones, each bearing an image of my crying face, across the site. Audience was invited to witness the laborious act of placing the stones. The installation remains in place.
                  <br /><br />
                  The performance and installation took place at Font de la Mare de Déu, El Bruc, during my residency at Canserrat.
                  <br /><br />
                  <Link href="/works/it-never-starts-font">The installation</Link>
                  <br /><br />
              </p>
          </div>
      </div>
  )
}
