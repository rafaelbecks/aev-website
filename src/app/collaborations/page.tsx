import Image from 'next/image';
import Link from "next/link";

import performances1 from '../../../public/assets/collaborations/1.jpg'
import performances3 from '../../../public/assets/collaborations/3.jpeg'
import currentObsession from '../../../public/assets/collaborations/current-obsession/1.jpg'
import putadeamor from '../../../public/assets/collaborations/puta/putadeamor.jpg'

export default function Collaborations() {
    return (
        <div className="performances-container">
            <div className="performances">
                <Link href="collaborations/pomodoro">
                    <div className="item">
                        <Image
                            alt="Á cue: pomodoro"
                            src={performances1}
                        />
                        <h3>Á cue: pomodoro <br />with John Claesson.</h3>
                    </div>
                </Link>
                <Link href="collaborations/quooriem">
                    <div className="item">
                        <Image
                            alt="Quööriem"
                            src={performances3}
                        />
                        <h3>Quööriem<br />at Eric Ericssonhallen</h3>
                    </div>
                </Link>
                <Link href="collaborations/current-obsession">
                    <div className="item">
                        <Image
                            alt="Current Obsession"
                            src={currentObsession}
                        />
                        <h3>Current Obsession <br />The Placeholder Issue Chapter 1</h3>
                    </div>
                </Link>
            </div>
            <div className="performances">
                <Link href="collaborations/elida-y-rafa">
                    <div className="item">
                        <Image
                            alt="Elida y Rafa"
                            src={putadeamor}
                        />
                        <h3>Elida y Rafa</h3>
                    </div>
                </Link>
                <div className="item" />
                <div className="item" />
            </div>
        </div>
    )
}
