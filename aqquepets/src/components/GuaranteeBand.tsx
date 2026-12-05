import Link from "next/link";
import { IconShield, IconVet, IconRefund, IconChat } from "./Icons";

export function GuaranteeBand() {
  return (
    <div className="guarantee">
      <div>
        <div className="g-badge"><div><b>6</b><span>Month<br />Health<br />Guarantee</span></div></div>
        <h2>Every pet comes with a <b>6-month</b> health guarantee</h2>
        <p className="lead">Puppy, kitten or python — if a vet diagnoses a covered health condition within six months of collection, we put it right.</p>
        <p style={{ marginTop: 28 }}><Link href="/guarantee" className="btn btn-light">Read the guarantee</Link></p>
      </div>
      <div className="g-list">
        <div className="g-item"><span className="g-icon"><IconShield /></span><h3>Covers all pets</h3><p>Included with every puppy, kitten and albino python at no extra cost.</p></div>
        <div className="g-item"><span className="g-icon"><IconVet /></span><h3>Hereditary &amp; congenital conditions</h3><p>Covered when diagnosed by a registered vet within 6 months.</p></div>
        <div className="g-item"><span className="g-icon"><IconRefund /></span><h3>Vet costs or replacement</h3><p>We cover treatment costs or offer a replacement pet — your choice.</p></div>
        <div className="g-item"><span className="g-icon"><IconChat /></span><h3>Real support</h3><p>Message us any time for advice on feeding, training and settling in.</p></div>
      </div>
    </div>
  );
}
