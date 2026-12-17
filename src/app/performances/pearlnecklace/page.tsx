"use client"
import { useState } from "react";
import Image from 'next/image';

import {Baskervville, Crimson_Text } from "next/font/google";
import FsLightbox from "fslightbox-react";

import head from '../../../../public/assets/performances/pearlnecklace/head.jpg'
import img2 from '../../../../public/assets/performances/pearlnecklace/2.jpg'
import img3 from '../../../../public/assets/performances/pearlnecklace/3.jpg'
import img4 from '../../../../public/assets/performances/pearlnecklace/4.jpg'
import img5 from '../../../../public/assets/performances/pearlnecklace/5.jpg'
import img6 from '../../../../public/assets/performances/pearlnecklace/6.jpg'
import img7 from '../../../../public/assets/performances/pearlnecklace/7.jpg'

const BaskervvilleFont = Baskervville({ subsets: ['latin'],   style: ['normal', 'italic'], weight: "400" })

const CrimsonFont = Crimson_Text({ subsets: ['latin'], weight: "400" })

export default function Pearlnecklace() {

    const [lightboxController, setLightboxController] = useState({
        toggler: false,
        slide: 1
    });

    const images = [head, img2, img3, img4, img5, img6, img7]

  return (
      <div className="performances-container">

          <div className="vimeo-container" onClick={() => {
              setLightboxController({toggler: !lightboxController.toggler, slide: 1})
          }}>
              <Image
                  alt="The Pearlnecklace"
                  src={head}
              />
          </div>

          <div className="performances">
              {images.slice(1, 4).map((image, index) => (
                  <div className="item" key={image.src} onClick={() => {
                      setLightboxController({toggler: !lightboxController.toggler, slide: index + 2})
                  }}>
                      <Image
                          alt="The Pearlnecklace"
                          src={image}
                      />
                  </div>
              ))}
          </div>
          <div className="performances">
              {images.slice(4).map((image, index) => (
                  <div className="item" key={image.src} onClick={() => {
                      setLightboxController({toggler: !lightboxController.toggler, slide: index + 5})
                  }}>
                      <Image
                          alt="The Pearlnecklace"
                          src={image}
                      />
                  </div>
              ))}
          </div>

          <div className={`description ${BaskervvilleFont.className}`}>
              <h2 className={CrimsonFont.className}>The Pearlnecklace<br />”Jag klättrade ner i Ráns säng”</h2>
              <p className="body">
                  The first manifestation of The Pearl Necklace: ”Jag klättrade ner i Ráns säng” consists of a textile installation, a performance and a video work.
                  <br /><br />
                  I lie asleep within the textile installation, dressed in a self-made diving suit. A photograph of ama divers at work is incorporated into the textile, while blue bands form a grid pattern inspired by the Japanese talisman Dōman. Handwoven nets made of silk thread connect ice buoys positioned at the four corners. On the TV screen, a video shows an artisan at Mikimoto Pearl Island restringing the pearl necklace I inherited from my grandmother.
                  <br /><br />
                  Shown at Studio K18, Stockholm 2026.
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
