// Side-specific pages for the Amit & Shreya invitation (bride: Kashyap family, groom: Sharma family).
// Built only from the template's own helpers so every page keeps the A4 look.
import { KIT } from './m22434.js'
import { AddToCalendar } from './m69872.js'
import { SIDE, MAPS } from '../data.js'

const DEVA = "'Noto Serif Devanagari','Kohinoor Devanagari','Nirmala UI',serif"
const QRS = {
  nirmal: '/images/amit-shreya/qr-nirmal.png',
  residence: '/images/amit-shreya/qr-residence.png',
  sheesh: '/images/amit-shreya/qr-sheesh.png',
}

const Sp = ({ h }) => <div style={{ height: KIT.w(h) }} />

function Deva({ children, size = 3.2, delay = 0, style }) {
  const { w, $, x } = KIT
  return (
    <p className="aa-r" lang="hi" style={{ ...$(delay), fontFamily: DEVA, fontSize: w(size), color: x, margin: 0, lineHeight: 1.7, ...style }}>
      {children}
    </p>
  )
}

function Tel({ name, num, delay }) {
  const { w, $, j, u, x } = KIT
  return (
    <a
      href={`tel:+91${num}`}
      className="aa-r"
      style={{ ...$(delay), display: 'block', fontFamily: j, fontSize: w(3.6), color: u, textDecoration: 'none', lineHeight: 1.6 }}
    >
      {name} <span style={{ color: x, fontWeight: 600, letterSpacing: '.06em' }}>· {num}</span>
    </a>
  )
}

function MapPill({ href, delay, label = 'View on map' }) {
  const { V, w, $ } = KIT
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="aa-pill aa-r" style={{ ...$(delay), marginTop: w(3.6) }}>
      <V size={w(3.6)} />
      {label}
    </a>
  )
}

function Cal({ event, file, delay }) {
  const { w, $, j, x } = KIT
  return (
    <div className="aa-r" style={{ ...$(delay), marginTop: w(3.2) }}>
      <AddToCalendar
        event={event}
        fileName={file}
        accent={x}
        color={x}
        bg="rgba(250,244,235,.7)"
        label="Add to calendar"
        style={{ fontFamily: j, fontWeight: 600, fontSize: w(2.6), letterSpacing: '.2em' }}
      />
    </div>
  )
}

const ev = (title, start, endHours, location, details) => {
  const s = new Date(start)
  return {
    title,
    start: s,
    end: new Date(s.getTime() + endHours * 36e5),
    location,
    details,
    uid: `${title.replace(/\W+/g, '-').toLowerCase()}-${SIDE.side}@amit-shreya.velorain.workers.dev`,
  }
}

/* ───────────────────────── Reveal (first page) ───────────────────────── */

function BrideReveal() {
  const { J, B, H, X, G, x, y, w } = KIT
  const small = { caps: false, track: 0, step: 0.025, style: { lineHeight: 1.35 } }
  return (
    <J top={11} bottom={6} w={88}>
      <B size={2.7} track={0.3} color={x} delay={0.2}>॥ Om Ganeshay Namah ॥</B>
      <G w={16} delay={0.5} gap={2.4} />
      <B size={2.4} track={0.3} color={y} delay={0.8} style={{ lineHeight: 1.8 }}>
        With the heavenly blessings
        <br />
        of our grandparents
      </B>
      <H text="Late Sh. Ram Dayal" size={4.3} delay={1.1} {...small} />
      <H text="& Late Smt. Ram Pyari" size={4.3} delay={1.5} {...small} />
      <Sp h={2.6} />
      <B size={2.4} track={0.3} color={y} delay={2}>and parents</B>
      <H text="Mr. Bhagwan Das Kashyap" size={4.3} delay={2.3} {...small} />
      <H text="& Mrs. Rajnee Kashyap" size={4.3} delay={2.7} {...small} />
      <Sp h={2.8} />
      <B size={2.4} track={0.26} color={y} delay={3.2} style={{ lineHeight: 1.85 }}>
        Request the pleasure of your company
        <br />
        at the marriage ceremony
        <br />
        of their daughter
      </B>
      <Sp h={2.4} />
      <H text="Shreya" size={7.2} delay={3.8} />
      <X size={8} delay={4.5} style={{ margin: `${w(0.2)} 0` }}>with</X>
      <H text="Amit" size={7.2} delay={4.9} />
    </J>
  )
}

function GroomReveal() {
  const { J, B, H, X, G, x, y, w } = KIT
  const small = { caps: false, track: 0, step: 0.025, style: { lineHeight: 1.35 } }
  return (
    <J top={9.5} bottom={5} w={90}>
      <B size={2.3} track={0.22} color={x} delay={0.1}>
        Jai Baba Maimal Ji &nbsp;·&nbsp; Jai Mata Di
      </B>
      <Deva size={3.8} delay={0.3} style={{ marginTop: w(1) }}>॥ श्री गणेशाय नमः ॥</Deva>
      <Deva size={3.25} delay={0.5} style={{ color: y, lineHeight: 1.6 }}>
        विघ्न हरण मंगल करण, श्री गणपति महाराज ।
        <br />
        प्रथम निमन्त्रण आपको, पूरण करियो काज ॥
      </Deva>
      <G w={16} delay={0.8} gap={2} />
      <B size={2.3} track={0.28} color={y} delay={1}>With the heavenly blessings of grandparents</B>
      <H text="Late Smt. Neejo Devi & Late Sh. Birbal Uppal" size={3.7} delay={1.3} {...small} step={0.015} style={{ lineHeight: 1.35, marginTop: w(0.6) }} />
      <Sp h={2.4} />
      <B size={2.3} track={0.28} color={y} delay={1.9}>With the blessings of parents</B>
      <H text="Smt. Shashi Lata & Late Sh. Ashok Kumar Sharma" size={3.7} delay={2.1} {...small} step={0.015} style={{ lineHeight: 1.35, marginTop: w(0.6) }} />
      <Sp h={2} />
      <B size={2.3} track={0.24} color={y} delay={2.6} style={{ lineHeight: 1.85 }}>
        Request the pleasure of your company
        <br />
        on the auspicious occasion of the
      </B>
      <X size={7.4} delay={3} style={{ margin: `${w(0.4)} 0` }}>Wedding Ceremony</X>
      <B size={2.3} track={0.28} color={y} delay={3.3}>of their beloved son</B>
      <Sp h={1.6} />
      <H text="Amit" size={7} delay={3.6} />
      <X size={7.4} delay={4.1} style={{ margin: `${w(0.1)} 0` }}>with</X>
      <H text="Shreya" size={7} delay={4.4} />
      <B size={2.1} track={0.16} color={y} delay={5} style={{ marginTop: w(1.6), lineHeight: 1.7 }}>
        (D/o Smt. Rajnee Kashyap
        <br />& Sh. Bhagwan Das Kashyap)
      </B>
    </J>
  )
}

export function RevealCopy() {
  return SIDE.side === 'groom' ? <GroomReveal /> : <BrideReveal />
}

/* ───────────────────────── Event pages ───────────────────────── */

function EventPage({ id, flip, title, tagline, text, date, day, times, event, file }) {
  const { q: Page, J, B, H, X, Y, O, G, p, u, x, w } = KIT
  return (
    <Page id={id} art={p.floral} flip={flip} label={title}>
      <J top={14} bottom={20} wash>
        <B size={2.6} track={0.5} color={x} delay={0.1}>
          The
        </B>
        <X size={12} delay={0.3}>
          {title}
        </X>
        <Y text={tagline} size={4.4} delay={0.9} />
        <G w={16} delay={1.6} gap={2.6} />
        <O size={3.9} delay={1.9} color={u} style={{ lineHeight: 1.65 }}>
          {text}
        </O>
        <G w={10} delay={2.4} gap={2.8} />
        <H text={date} size={4.8} delay={2.7} />
        <B size={2.7} track={0.36} color={x} delay={3.2} style={{ marginTop: w(1) }}>
          {day}
        </B>
        {times.map(([label, t], i) => (
          <B key={label + i} size={2.7} track={0.3} color={u} delay={3.4 + 0.2 * i} style={{ marginTop: w(0.6) }}>
            {label} · <b style={{ fontWeight: 600 }}>{t}</b>
          </B>
        ))}
        {event && <Cal event={event} file={file} delay={3.9} />}
      </J>
    </Page>
  )
}

function VenuePage({ id, eyebrow, line1, line2, place, when, href, qr, alt }) {
  const { q: Page, J, B, H, G, V, QR, aa: Birds, p, x, w, $ } = KIT
  return (
    <Page id={id} art={p.backwater} overlays={<Birds />} label="Venue">
      <J top={11.5} bottom={30}>
        <B size={3} track={0.52} color={x} delay={0.1}>
          {eyebrow}
        </B>
        <G w={14} delay={0.35} gap={2.2} />
        <div className="aa-p" style={{ ...$(0.6), marginBottom: w(1.6) }}>
          <div className="aa-bob">
            <V size={w(7)} />
          </div>
        </div>
        <H text={line1} size={6.4} delay={0.9} step={0.05} />
        {line2 && <H text={line2} size={6.4} delay={1.3} step={0.05} />}
        <B size={2.7} track={0.3} color={x} delay={2} style={{ marginTop: w(1.4) }}>
          {place}
        </B>
        {when && (
          <B size={2.4} track={0.3} color={x} delay={2.2} style={{ marginTop: w(0.6) }}>
            {when}
          </B>
        )}
        <MapPill href={href} delay={2.4} />
        <QR src={qr} alt={alt} delay={3} style={{ marginTop: w(3.4) }} />
      </J>
    </Page>
  )
}

function RsvpPage({ flip = 'x' }) {
  const { q: Page, J, B, H, G, O, ad: Rsvp, p, u } = KIT
  return (
    <Page id="aa-rsvp" art={p.floral} flip={flip} label="RSVP">
      <J top={19.5} bottom={12} wash start>
        <B size={3} track={0.5} delay={0.1}>
          Kindly
        </B>
        <H text="RSVP" size={12} weight={300} track={0.34} delay={0.3} step={0.1} />
        <G w={14} delay={0.9} gap={2.4} />
        <O size={4.2} delay={1.2} color={u}>
          We’d be delighted to have you
          <br />
          with us on this special day.
        </O>
        <div style={{ height: KIT.w(4) }} />
        <Rsvp />
      </J>
    </Page>
  )
}

/* ───────────────────────── Bride side ───────────────────────── */

function BridePages() {
  const { q: Page, J, B, X, O, G, p, u, x, w } = KIT
  return (
    <>
      <EventPage
        id="aa-mehendi"
        title="Mehendi"
        tagline="Where every stroke tells a story"
        text="From delicate henna strokes to spontaneous dance moves, we are making an evening of it."
        date="14 February 2027"
        day="Sunday"
        times={[['Evening', '5:00 PM']]}
        event={ev('Mehendi — Shreya & Amit', '2027-02-14T17:00:00+05:30', 4, '', 'Mehendi ceremony of Shreya & Amit. Sunday, 14 February 2027, 5:00 PM.')}
        file="shreya-amit-mehendi"
      />
      <EventPage
        id="aa-haldi"
        flip="x"
        title="Haldi"
        tagline="Wrapped in golden hues"
        text="With loved ones close and haldi at hand, we’re soaking in every moment before the wedding."
        date="15 February 2027"
        day="Monday"
        times={[['Morning', '11:00 AM']]}
        event={ev('Haldi — Shreya & Amit', '2027-02-15T11:00:00+05:30', 3, '', 'Haldi ceremony of Shreya & Amit. Monday, 15 February 2027, 11:00 AM.')}
        file="shreya-amit-haldi"
      />
      <EventPage
        id="aa-wedding"
        title="Wedding"
        tagline="With vows, we begin our forever"
        text="From this day on, every step leads towards the life we’ll build together."
        date="16 February 2027"
        day="Tuesday"
        times={[
          ['Wedding', '8:00 PM'],
          ['Baraat Swagat', '8:30 PM'],
        ]}
      />
      <VenuePage
        id="aa-venue"
        eyebrow="Venue"
        line1="Nirmal"
        line2="Resort"
        place="Bareilly"
        when="Tuesday · 16 February 2027"
        href={MAPS.nirmal}
        qr={QRS.nirmal}
        alt="QR code for directions to Nirmal Resort, Bareilly"
      />
      <Page id="aa-dress" art={p.floral} flip="x" label="Dress code">
        <J top={22} bottom={26} wash>
          <B size={2.6} track={0.5} color={x} delay={0.1}>
            The
          </B>
          <X size={11} delay={0.3}>
            Dress Code
          </X>
          <G w={16} delay={1} gap={2.8} />
          <O size={5} delay={1.3} color={u}>
            Wear what makes you
            <br />
            feel wonderful.
          </O>
          <G w={10} delay={2} gap={3.4} />
          <B size={2.7} track={0.4} color={x} delay={2.3}>
            The gentlemen’s brief
          </B>
          <O size={4.6} delay={2.7} color={u} style={{ marginTop: w(1.2) }}>
            Celebrate like you helped
            <br />
            plan this wedding.
          </O>
        </J>
      </Page>
      <RsvpPage flip={undefined} />
    </>
  )
}

function BrideClosing() {
  const { J, B, X, O, G, af: Mono, u, x, w } = KIT
  return (
    <J top={9} bottom={6} w={88}>
      <Mono delay={0.4} />
      <X size={7.2} delay={1} style={{ marginTop: w(1.6) }}>
        With Love & Gratitude
      </X>
      <O size={3.9} delay={1.5} color={u} style={{ marginTop: w(1.6), lineHeight: 1.65 }}>
        We’ve planned the rituals, picked the flowers,
        <br />
        practised the dances, and now
        <br />
        all that’s missing is you.
        <br />
        Please come, we need witnesses.
      </O>
      <X size={6} delay={2.3} style={{ marginTop: w(1.8) }}>
        — The Kashyap Family
      </X>
      <G w={14} delay={2.8} gap={2.8} />
      <B size={2.5} track={0.36} color={x} delay={3}>
        For anything along the way
      </B>
      <div style={{ marginTop: w(1.2) }}>
        <Tel name="Mr. B.D. Kashyap" num="8057007561" delay={3.2} />
        <Tel name="Mrs. Rajnee Kashyap" num="9927878578" delay={3.4} />
      </div>
      <B size={2.6} track={0.46} color={x} delay={3.8} style={{ marginTop: w(2.6) }}>
        Shreya & Amit · 16 · 02 · 2027
      </B>
    </J>
  )
}

/* ───────────────────────── Groom side ───────────────────────── */

function Row({ name, time, delay }) {
  const { w, $, j, u, x } = KIT
  return (
    <div
      className="aa-r"
      style={{ ...$(delay), display: 'flex', alignItems: 'baseline', gap: w(1.6), width: '100%', fontFamily: j, fontSize: w(3.8), color: u, lineHeight: 1.7 }}
    >
      <span style={{ fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', fontSize: '.86em' }}>{name}</span>
      <span style={{ flex: 1, borderBottom: '1px dotted rgba(160,124,69,.7)', transform: `translateY(-${w(0.8)})` }} />
      <span style={{ color: x, fontWeight: 600 }}>{time}</span>
    </div>
  )
}

function GroomPages() {
  const { q: Page, J, B, H, X, G, p, u, x, w } = KIT
  const days = [
    ['Saturday, 13 February 2027', [['Haldi', '4:00 PM']]],
    [
      'Sunday, 14 February 2027',
      [
        ['Saant', '12:30 PM'],
        ['Jag', '1:30 PM onwards'],
      ],
    ],
    [
      'Tuesday, 16 February 2027',
      [
        ['Sehra Bandi', '6:00 PM'],
        ['Departure of Barat', '8:00 PM'],
      ],
    ],
  ]
  let d = 1.6
  return (
    <>
      <Page id="aa-programme" art={p.floral} label="Programme">
        <J top={12} bottom={14} w={80} wash>
          <X size={11} delay={0.2}>
            Programme
          </X>
          <B size={2.6} track={0.4} color={x} delay={0.7} style={{ marginTop: w(0.6) }}>
            At our residence
          </B>
          <H text="Machine Domana, Satguru Nagar" size={3.9} caps={false} track={0} step={0.02} delay={0.9} style={{ marginTop: w(0.6) }} />
          <G w={14} delay={1.4} gap={2.4} />
          {days.map(([day, rows]) => {
            const block = (
              <div key={day} style={{ width: '100%', marginBottom: w(2.6) }}>
                <B size={2.6} track={0.24} color={x} delay={(d += 0.3)} style={{ marginBottom: w(0.6) }}>
                  {day}
                </B>
                {rows.map(([n, t]) => (
                  <Row key={n} name={n} time={t} delay={(d += 0.25)} />
                ))}
              </div>
            )
            return block
          })}
          <MapPill href={MAPS.residence} delay={4.2} label="Residence on map" />
        </J>
      </Page>
      <VenuePage
        id="aa-venue"
        eyebrow="Wedding Venue"
        line1="Nirmal"
        line2="Resort"
        place="Bareilly"
        when="Tuesday · 16 February 2027"
        href={MAPS.nirmal}
        qr={QRS.nirmal}
        alt="QR code for directions to Nirmal Resort, Bareilly"
      />
      <Page id="aa-dinner" art={p.floral} flip="x" label="Dinner">
        <J top={13} bottom={10} wash>
          <B size={2.6} track={0.5} color={x} delay={0.1}>
            Please join us at
          </B>
          <X size={12} delay={0.3}>
            Dinner
          </X>
          <G w={14} delay={0.9} gap={2.4} />
          <H text="19 February 2027" size={4.8} delay={1.1} />
          <B size={2.7} track={0.36} color={x} delay={1.5} style={{ marginTop: w(1) }}>
            Friday · 7:00 PM onwards
          </B>
          <G w={10} delay={1.8} gap={2.8} />
          <B size={2.6} track={0.5} color={x} delay={2}>
            Venue
          </B>
          <H text="Kamla Sheesh Mehal" size={5.4} caps={false} track={0.02} delay={2.2} style={{ marginTop: w(1) }} />
          <B size={2.7} track={0.3} color={u} delay={2.6} style={{ marginTop: w(0.8) }}>
            Nagbani · Jammu
          </B>
          <MapPill href={MAPS.sheesh} delay={2.8} />
          <KIT.QR src={QRS.sheesh} alt="QR code for directions to Kamla Sheesh Mehal, Nagbani" delay={3.2} style={{ marginTop: w(3) }} />
          <Cal
            event={ev('Dinner — Amit & Shreya', '2027-02-19T19:00:00+05:30', 4, 'Kamla Sheesh Mehal, Nagbani, Jammu', `Wedding dinner of Amit & Shreya. Friday, 19 February 2027, 7:00 PM onwards. Map: ${MAPS.sheesh}`)}
            file="amit-shreya-dinner"
            delay={3.6}
          />
        </J>
      </Page>
      <RsvpPage flip={undefined} />
    </>
  )
}

function GroomClosing() {
  const { J, B, H, X, O, G, af: Mono, u, x, w } = KIT
  return (
    <J top={9} bottom={6} w={88}>
      <Mono delay={0.4} />
      <O size={4.3} delay={1} color={u} style={{ marginTop: w(2), lineHeight: 1.6 }}>
        “Mere Chachu Ki Shaadi Mein
        <br />
        Jalool-Jalool Aana…”
      </O>
      <X size={6.4} delay={1.6} style={{ marginTop: w(0.6) }}>
        Gugu & Kaavish
      </X>
      <G w={14} delay={2} gap={2.6} />
      <B size={2.4} track={0.34} color={x} delay={2.2}>
        With best compliments from
      </B>
      <H text="Entire Sharma Family" size={4.6} caps={false} track={0.02} delay={2.4} style={{ marginTop: w(0.8) }} />
      <B size={2.4} track={0.3} color={u} delay={2.8} style={{ marginTop: w(0.4) }}>
        Relatives & Friends
      </B>
      <G w={10} delay={3} gap={2.6} />
      <B size={2.4} track={0.34} color={x} delay={3.1}>
        A cordial invitation from
      </B>
      <div style={{ marginTop: w(1) }}>
        <Tel name="Mr. Aman Kumar Sharma" num="9697106177" delay={3.3} />
        <Tel name="Smt. Shashi Lata" num="9055692877" delay={3.5} />
      </div>
      <B size={2.6} track={0.46} color={x} delay={3.9} style={{ marginTop: w(2.4) }}>
        Amit & Shreya · 16 · 02 · 2027
      </B>
    </J>
  )
}

export function SidePages() {
  return SIDE.side === 'groom' ? <GroomPages /> : <BridePages />
}

export function ClosingCopy() {
  return SIDE.side === 'groom' ? <GroomClosing /> : <BrideClosing />
}
