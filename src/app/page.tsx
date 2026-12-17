import Image from 'next/image';
import Link from "next/link";

import works1 from '../../public/assets/trascendence.jpg'
import CrescentMoon from '../../public/assets/performances/crescent-moon/video-thumbnail.jpg'
import pearlnecklace from '../../public/assets/pearlnecklace.jpg'

import hero from '../../public/assets/hero.png'
export default function Home() {
  return (
      <>
          <div className="hero" style={{
              backgroundImage: `url(${hero.src})`,
              // backgroundPositionY: '-235px',
              // backgroundPositionX: '-23px',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat'
          }}>
              <h1>Amanda Elida Varhaugvik</h1>
          </div>
          <div className="works">
              <Link href="performances/pearlnecklace">
                  <div className="grid-element">
                      <Image
                          alt="The Pearlnecklace"
                          src={pearlnecklace}
                      />
                      <h3>The Pearlnecklace<br />”Jag klättrade ner i Ráns säng”</h3>
                  </div>
              </Link>

              <Link href="performances/waiting-for-crescent-moon">
                  <div className="grid-element">
                      <Image
                          alt="Waiting for the crescent moon"
                          src={CrescentMoon}
                      />
                      <h3>Waiting for the crescent moon</h3>
                  </div>
              </Link>

              <Link href="performances/merging-costume-voice-transcendence/konstfack">
                  <div className="grid-element">
                      <Image
                          alt="A merging of Costumes, Voice and Transcendence"
                          src={works1}
                      />
                      <h3>A merging of Costumes, Voice & Transcendence</h3>
                  </div>
              </Link>
          </div>
      </>
  )
}
