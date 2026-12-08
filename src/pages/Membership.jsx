import { Link } from 'react-router-dom'
import twoCars from '../assets/photo-two-cars-charger.jpg'
import twoCars640 from '../assets/photo-two-cars-charger-640.jpg'
import { isOfferLive } from '../offer'

export default function Membership() {
  const offer = isOfferLive()

  return (
    <div className="page">
      <h1>Membership &amp; pricing</h1>
      <p className="subtitle">
        Choose a membership and see hire charges.
      </p>

      {/* ── Membership types ─────────────────────────────────────────────────── */}
      <div className="card" id="membership-types">
        <h2>Membership types</h2>
        <p>There are three membership types:</p>
        <ul>
          <li><strong>Driver Member</strong> — hire the car yourself</li>
          <li><strong>Need a Lift Member</strong> — for less mobile residents unable to drive — hire the car and get a volunteer to drive</li>
          <li style={{ marginBottom: 0 }}><strong>Volunteer Driver Member</strong> — drive less-mobile members; membership is <strong>free of charge</strong>*</li>
        </ul>
        <p className="footnote">
          * Should a volunteer driver wish to use the cars for personal use they
          will need to subscribe.
        </p>
      </div>

      <figure className="figure">
        <img
          src={twoCars}
          srcSet={`${twoCars640} 640w, ${twoCars} 1106w`}
          sizes="(max-width: 700px) 100vw, 852px"
          width="1106"
          height="737"
          loading="lazy"
          decoding="async"
          alt="Both TECC cars, in green club livery, parked side by side at a charge point"
        />
        <figcaption>Both club cars at the charge point</figcaption>
      </figure>

      {/* ── Offer: 50% off subscription, Jan–Mar 2027 (hides itself from 1 Apr 2027) ── */}
      {offer && (
        <section className="offer-banner" id="offer" aria-labelledby="offer-heading">
          <h2 id="offer-heading">50% off* membership subscription for Jan, Feb &amp; March 2027</h2>
          <p>
            <em className="offer-strap">
              Offer to new and existing members living in Tilton on the Hill and Halstead.
            </em>
          </p>
          {/* How the discount is applied: confirmed by Selene with Darren, 8 Dec 2026.
              DRAFT — club to confirm: when standard pricing resumes, and any
              further terms. */}
          <ul>
            <li>
              Join before the end of December 2026 to get the reduced subscription
              for all three months.
            </li>
            <li>
              During December the booking system will still show the standard
              prices. But even if you join in December, your first subscription
              payment will be in January 2027 and the 50% off will be applied
              automatically.
            </li>
            <li>
              Only the monthly subscription is reduced. Hourly and day rates stay
              the same.
            </li>
          </ul>
        </section>
      )}

      {/* ── Hire charges ──────────────────────────────────────────────────────── */}
      <div className="card" id="hire-charges">
        <h2>Hire charges for Driver Members</h2>
        <table className="pricing-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Plan</th>
              <th scope="col" role="columnheader">Monthly fee</th>
              <th scope="col" role="columnheader">Hourly rate</th>
              <th scope="col" role="columnheader">Day rate</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            <tr role="row">
              <td role="cell" data-label="Plan">Frequent</td>
              <td role="cell" data-label="Monthly fee">
                {offer ? (
                  <span>
                    £30 / <span className="offer-price"><span className="visually-hidden">offer price </span>£15*</span> month
                  </span>
                ) : (
                  '£30 / month'
                )}
              </td>
              <td role="cell" data-label="Hourly rate">£5 / hour</td>
              <td role="cell" data-label="Day rate">£45 max. per 24 hrs</td>
            </tr>
            <tr role="row">
              <td role="cell" data-label="Plan">Infrequent</td>
              <td role="cell" data-label="Monthly fee">
                {offer ? (
                  <span>
                    £10 / <span className="offer-price"><span className="visually-hidden">offer price </span>£5*</span> month
                  </span>
                ) : (
                  '£10 / month'
                )}
              </td>
              <td role="cell" data-label="Hourly rate">£10 / hour</td>
              <td role="cell" data-label="Day rate">£70 max. per 24 hrs</td>
            </tr>
          </tbody>
        </table>
        {offer && (
          <p className="footnote offer-price" style={{ marginBottom: '0.875rem' }}>
            * Offer price for January, February and March 2027 only.
          </p>
        )}
        <p>
          Membership covers either one person or two adults at the same address.
          Electricity, insurance, breakdown cover, MOT, and servicing are all included —
          there is no mileage charge.
        </p>
        <p>
          According to the AA, using a TECC car works out far cheaper than running
          your own — whether it&apos;s owned or leased. The AA puts the cost of
          running a car at £380 to £680 a month as a minimum. See the AA&apos;s own
          figures for{' '}
          <a
            href="https://www.theaa.com/driving-advice/driving-costs/running-costs"
            target="_blank"
            rel="noopener noreferrer"
          >
            the running costs of car ownership
          </a>{' '}
          and{' '}
          <a
            href="https://www.theaa.com/car-leasing/leasing-guides/cost-of-running-a-car"
            target="_blank"
            rel="noopener noreferrer"
          >
            the cost of running a leased car
          </a>.
        </p>
        <ul style={{ marginBottom: 0 }}>
          <li><strong>Frequent driver:</strong> use of the cars on a daily or weekly frequency</li>
          <li style={{ marginBottom: 0 }}><strong>Infrequent driver:</strong> use of the cars on a monthly frequency</li>
        </ul>
      </div>

      {/* ── Additional charges ───────────────────────────────────────────────── */}
      <div className="card">
        <h2>Additional charges</h2>
        <p style={{ marginBottom: 0 }}>
          A few extra charges may apply in specific situations — for example running
          out of charge, returning a car late, or losing a key or charging card. Members
          are given the full list of additional charges when they join.
        </p>
      </div>

      {/* ── Cross-links ──────────────────────────────────────────────────────── */}
      <div className="card">
        <h2>Ready to join?</h2>
        <p style={{ marginBottom: 0 }}>
          See <Link to="/join">who can join and how</Link>, or find out about{' '}
          <Link to="/volunteer">becoming a volunteer driver</Link> — free of charge.
        </p>
      </div>

    </div>
  )
}
