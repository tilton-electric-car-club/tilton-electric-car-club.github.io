// 50% off membership subscription, Jan–Mar 2027 (Selene's email, 3 Dec 2026).
// Everything offer-related renders only while isOfferLive() is true, so the
// offer disappears on its own from 1 April 2027. Delete this file and its
// usages (Home.jsx, Membership.jsx) once the offer is over.
export const OFFER_END = new Date('2027-04-01T00:00:00') // local time, first day after the offer
export const isOfferLive = () => new Date() < OFFER_END
