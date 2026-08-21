export type PaymentMethod = "credit" | "onsite";
export type ReservationStatus = "confirmed" | "cancelled";

/** docs/schema.mdのRESERVATIONS + PAYMENTSに対応する型（1:1のPaymentsを一つにまとめて表現）。 */
export type Reservation = {
  id: string;
  reservationNumber: string;
  roomSlug: string;
  planSlug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  paymentMethod: PaymentMethod;
  status: ReservationStatus;
  totalPrice: number;
  createdAt: string;
};
