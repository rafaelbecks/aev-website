"use client"
import { useState } from "react";
import Image from 'next/image';
import Link from "next/link";

import {Baskervville, Crimson_Text } from "next/font/google";
import FsLightbox from "fslightbox-react";

import head from '../../../../public/assets/works/never-starts-font/head.jpg'
import img1 from '../../../../public/assets/works/never-starts-font/1.jpg'
import img2 from '../../../../public/assets/works/never-starts-font/2.jpg'
import img3 from '../../../../public/assets/works/never-starts-font/3.jpg'

const BaskervvilleFont = Baskervville({ subsets: ['latin'],   style: ['normal', 'italic'], weight: "400" })

const CrimsonFont = Crimson_Text({ subsets: ['latin'], weight: "400" })

export default function ItNeverStartsFontWork() {

    const [lightboxController, setLightboxController] = useState({
        toggler: false,
        slide: 1
    });

    const images = [head, img1, img2, img3]

  return (
      <div className="performances-container">
          <div className="vimeo-container" onClick={() => {
              setLightboxController({toggler: !lightboxController.toggler, slide: 1})
          }}>
              <Image
                  alt="It never starts, Thus, It never ends, Font de la Mare de Déu"
                  src={head}
              />
          </div>

          <div className="performances">
              {images.slice(1).map((image, index) => (
                  <div className="item" key={image.src} onClick={() => {
                      setLightboxController({toggler: !lightboxController.toggler, slide: index + 2})
                  }}>
                      <Image
                          alt="It never starts, Thus, It never ends"
                          src={image}
                      />
                  </div>
              ))}
          </div>

          <div className={`description ${BaskervvilleFont.className}`}>
              <h2 className={CrimsonFont.className}>It never starts, Thus, It never ends,<br />Font de la Mare de Déu.</h2>
              <p className="body">
                  Part two of the series It never starts, Thus, It never ends.
                  <br /><br />
                  An installation consisting of three alabaster stone sculptures featuring decoupage and lithographic prints. The installation remains at the site.
                  <br /><br />
                  The performance and installation took place at Font de la Mare de Déu, El Bruc, during my residency at Canserrat.
                  <br /><br />
                  <Link href="/performances/it-never-starts-font">The performance</Link>
                  <br /><br />
              </p>

              <FsLightbox
                  toggler={lightboxController.toggler}
                  sources={images.map((image) => String(image.src))}
                  type="image"
                  slide={lightboxController.slide}
              />
          </div>
      </div>
  )
}
