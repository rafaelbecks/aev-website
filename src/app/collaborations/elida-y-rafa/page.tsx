"use client"
import { useState } from "react";
import Image from 'next/image';
import Link from "next/link";

import {Baskervville, Crimson_Text } from "next/font/google";
import FsLightbox from "fslightbox-react";

import putadeamor from '../../../../public/assets/collaborations/puta/putadeamor.jpg'
import olvidarlo from '../../../../public/assets/collaborations/elida-y-rafa/olvidarlo.jpg'
import laFare from '../../../../public/assets/collaborations/elida-y-rafa/la-fare.jpg'
import crescentMoon from '../../../../public/assets/performances/crescent-moon/video-thumbnail.jpg'

const BaskervvilleFont = Baskervville({ subsets: ['latin'],   style: ['normal', 'italic'], weight: "400" })

const CrimsonFont = Crimson_Text({ subsets: ['latin'], weight: "400" })

export default function ElidaYRafa() {

    const [lightboxController, setLightboxController] = useState({
        toggler: false,
        slide: 1
    });

    return (
        <div className="performances-container">
          <div className="vimeo-container" onClick={() => {
              setLightboxController({toggler: !lightboxController.toggler, slide: 1})
          }}>
              <Image
                  alt="Elida y Rafa"
                  src={putadeamor}
              />
          </div>
          <div className="performances">
              <div className="item" onClick={() => {
                  setLightboxController({toggler: !lightboxController.toggler, slide: 2})
              }}>
                  <Image
                      alt="Olvidarlo"
                      src={olvidarlo}
                  />
                  <h3>Olvidarlo</h3>
              </div>
              <div className="item" onClick={() => {
                  setLightboxController({toggler: !lightboxController.toggler, slide: 3})
              }}>
                  <Image
                      alt="La Fare"
                      src={laFare}
                  />
                  <h3>La Fare</h3>
              </div>
              <Link href="/performances/waiting-for-crescent-moon">
                  <div className="item">
                      <Image
                          alt="Waiting for the crescent moon"
                          src={crescentMoon}
                      />
                      <h3>Waiting for the crescent moon</h3>
                  </div>
              </Link>
          </div>

            <div className={`description ${BaskervvilleFont.className}`}>
                <h2 className={CrimsonFont.className}>Elida y Rafa</h2>
                <p className="body">
                  Elida y Rafa is a multidisciplinary duo working across borders, making music between Norway, Sweden, Venezuela and Argentina.
                  <br /><br />
                  Amanda Elida Varhaugvik and Rafael Becerra present Puta de Amor, a collaboration that crosses song, sound experimentation and musical traditions from Venezuela and Scandinavia. The project began in Stockholm during a period of migration and uncertainty and continued taking shape in Buenos Aires, exploring the meeting of different geographies, languages and musical traditions. In Buenos Aires the duo played two concerts, at Lalalá and Casa.Ele.Jardin.
                  <br /><br />
                  La Fare, a preview of the album Puta de Amor, takes its name from Norwegian slang that means to let go. Its rhythm is born from the Afro-Venezuelan quitiplás. Produced and recorded by Juan Ibarlucía at Territorio.
                  <br /><br />
                  <a href="https://open.spotify.com/track/4i4LykChghTXkfXcpkt5di" target="_blank">Olvidarlo on Spotify</a><br />
                  <a href="https://open.spotify.com/track/1EQubO50CgYaAR7ENCxUH1" target="_blank">La Fare on Spotify</a><br />
                  <a href="https://urort.p3.no/track/elida-y-rafa/la-fare" target="_blank">La Fare on NRK P3 Urørt</a><br />
                  <a href="https://waitingforthecrescentmoon.bandcamp.com/album/waiting-for-the-crescent-moon" target="_blank">Waiting for the Crescent Moon vinyl</a><br />
                  <a href="https://open.spotify.com/intl-es/album/17xKlJhzp4hqle0uRsscjq?si=am_T3dCNTFaWbM_mvuwCOg" target="_blank">Waiting for the Crescent Moon on Spotify</a><br /><br />
                </p>
                <FsLightbox
                    toggler={lightboxController.toggler}
                    sources={[
                        String(putadeamor.src),
                        String(olvidarlo.src),
                        String(laFare.src),
                    ]}
                    type="image"
                    slide={lightboxController.slide}
                />
            </div>
        </div>
    )
}
