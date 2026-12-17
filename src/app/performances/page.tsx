import Image from 'next/image';
import Link from "next/link";

import performances1 from '../../../public/assets/performances/trasncendence-1.jpg'
import performances2 from '../../../public/assets/performances/transcendence-2.jpg'
import performances3 from '../../../public/assets/performances/transcendence-3.jpg'
import performances4 from '../../../public/assets/performances/transcendence-4.jpg'
import performances5 from '../../../public/assets/performances/transcendence-5.jpg'
import performances6 from '../../../public/assets/performances/transcendence-6.jpg'
import crescentMoon from '../../../public/assets/performances/crescent-moon/video-thumbnail.jpg'
import bioAspen from '../../../public/assets/performances/crescent-moon/bio-aspen/principal.jpg'
import hdk from '../../../public/assets/collaborations/puta/handen3.jpg'
import pearlnecklace from '../../../public/assets/pearlnecklace.jpg'
import neverStartsFont from '../../../public/assets/performances/it-never-starts-font/poster.jpg'

export default function Performances() {
  return (
      <div className="performances-container">
          <div className="performances">
              <Link href="performances/pearlnecklace">
                  <div className="item">
                      <Image
                          alt="The Pearlnecklace"
                          src={pearlnecklace}
                      />
                      <h3>The Pearlnecklace<br />”Jag klättrade ner i Ráns säng”</h3>
                  </div>
              </Link>
              <Link href="performances/it-never-starts-font">
                  <div className="item">
                      <Image
                          alt="It never starts, Thus, It never ends"
                          src={neverStartsFont}
                      />
                      <h3>It never starts, Thus, It never ends<br />Font de la Mare de Déu</h3>
                  </div>
              </Link>
              <Link href="performances/waiting-for-crescent-moon/bio-aspen">
                  <div className="item">
                      <Image
                          alt="Waiting for the crescent moon at Bio Aspen"
                          src={bioAspen}
                      />
                      <h3>Waiting for the crescent moon <br />at Bio Aspen</h3>
                  </div>
              </Link>
              <Link href="performances/hdk">
                  <div className="item">
                      <Image
                          alt="Waiting for the crescent moon at Handen"
                          src={hdk}
                      />
                      <h3>Waiting for the crescent moon<br />at Handen Terminalen Konst</h3>
                  </div>
              </Link>
              <Link href="performances/waiting-for-crescent-moon">
                  <div className="item">
                      <Image
                          alt="Waiting for the crescent moon"
                          src={crescentMoon}
                      />
                      <h3><br />Waiting for the crescent moon</h3>
                  </div>
              </Link>
              <Link href="performances/him">
                  <div className="item">
                      <Image
                          alt="Him"
                          src={performances6}
                      />
                      <h3>Him <br />at Dotdotdot</h3>
                  </div>
              </Link>
              <Link href="performances/her/ranas">
                  <div className="item">
                      <Image
                          alt="Her at Rånäs"
                          src={performances5}
                      />
                      <h3>Her <br />at Rånäs slott</h3>
                  </div>
              </Link>
              <Link href="performances/her">
                  <div className="item">
                      <Image
                          alt="Her at Not Quite"
                          src={performances4}
                      />
                      <h3>Her <br />at Not Quite</h3>
                  </div>
              </Link>
              <Link href="performances/merging-costume-voice-transcendence/fashion-for-good">
              <div className="item">
                  <Image
                      alt="A merging of Costumes, Voice and Transcendence at Fashion for Good"
                      src={performances3}
                  />
                  <h3>A merging of Costumes, Voice & Transcendence <br />at Fashion for good Museum  </h3>
              </div>
              </Link>
              <Link href="performances/merging-costume-voice-transcendence/panncentralen">
                  <div className="item">
                      <Image
                          alt="A merging of Costumes, Voice and Transcendence at Gustavsberg"
                          src={performances2}
                      />
                      <h3>A merging of Costumes, Voice & Transcendence <br />at Panncentralen , Gustavsbergskonsthall </h3>
                  </div>
              </Link>
              <Link href="performances/merging-costume-voice-transcendence/konstfack">
                  <div className="item">
                      <Image
                          alt="A merging of Costumes, Voice and Transcendence at Konstfack"
                          src={performances1}
                      />
                      <h3>A merging of Costumes, Voice & Transcendence <br />at Vita havet, Konstfack</h3>
                  </div>
              </Link>
          </div>
          <br /><br /><br />
          </div>
  )
}
