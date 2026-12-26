// The public Booking engine API: a hotel's page, live availability and prices, and
// sending a reservation. Contract: zleeper-api docs/booking-engine-api.md.

export type PaymentMethod = 'pay_at_property' | 'bank_transfer';

export interface PagePromotion {
  id: string;
  kind: 'weekly' | 'monthly' | 'last_minute' | 'custom';
  name: string;
  percent: number;
  min_nights: number;
  days_before: number;
}

export interface PageSettings {
  slug: string;
  language: 'en' | 'id';
  brand_color: string;
  logo_url: string;
  cover_url: string;
  headline: string;
  subheadline: string;
  rooms_title: string;
  rooms_intro: string;
  offers_title: string;
  offers_intro: string;
  location_title: string;
  about_title: string;
  description: string;
  promotions: PagePromotion[];
  rules: {
    min_nights: number;
    max_nights: number;
    booking_window_months: number;
    same_day_cutoff: string;
    deposit_percent: number;
  };
  payments: PaymentMethod[];
  cancellation: { policy: string; text: string };
  house_rules: string;
  contact: { email: string; phone: string; instagram: string };
}

export interface PageProperty {
  name: string;
  address: string;
  city: string;
  province: string;
  country: string;
  postal_code: string;
  star_rating: number;
  currency: string;
  timezone: string;
  check_in: string;
  check_out: string;
  coordinates: { lat: number; lng: number } | null;
  photos: string[];
  facilities: string[];
  tax_percent: number;
}

export interface PageRoomType {
  id: string;
  name: string;
  photos: string[];
  bed: string;
  max_adults: number;
  max_children: number;
  facilities: string[];
  from_price: number;
  min_stay: number;
  max_stay: number;
}

export interface PublicPage {
  page: PageSettings;
  property: PageProperty;
  room_types: PageRoomType[];
  /** The property's local day, YYYY-MM-DD. */
  today: string;
  form_token: string;
}

export interface Quote {
  nightly: { date: string; price: number }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

/** A rate plan ("Room only", "Bed & breakfast") priced for one room for the whole stay. */
export interface RatePlanQuote extends Quote {
  /** '' for a room type without rate plans (sold at its usual price). */
  id: string;
  name: string;
  meal_plan: string;
  average_nightly: number;
}

export interface RoomAvailability {
  room_type_id: string;
  available_units: number;
  /** '' when the room can be reserved for this stay. */
  problem: string;
  /** The plans the guest can choose for this stay (Room only first). Older APIs leave it out. */
  rate_plans?: RatePlanQuote[];
  /** The default plan's quote (Room only), else the cheapest plan's. */
  quote: Quote | null;
  average_nightly: number;
}

export interface Availability {
  check_in: string;
  check_out: string;
  nights: number;
  adults: number;
  children: number;
  currency: string;
  tax_percent: number;
  stay_problem: string;
  promotion: { id: string; name: string; percent: number } | null;
  rooms: RoomAvailability[];
}

export interface ReservationRequest {
  check_in: string;
  check_out: string;
  rooms: { room_type_id: string; rate_plan_id: string; adults: number; children: number }[];
  guest: { first_name: string; last_name: string; email: string; phone: string };
  special_request: string;
  payment_method: PaymentMethod;
  expected_total: number;
  /** Left empty by people; filled by bots. */
  website: string;
  form_token: string;
  captcha_token: string;
}

export interface ReservationResult {
  reference: string;
  status: string;
  check_in: string;
  check_out: string;
  nights: number;
  rooms: {
    room_type_id: string;
    name: string;
    rate_plan_id?: string;
    rate_plan_name?: string;
    meal_plan?: string;
    adults: number;
    children: number;
    quote: Quote;
  }[];
  currency: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amount_due: number;
  payment_method: PaymentMethod;
  promotion: { id: string; name: string; percent: number } | null;
  bank: { bank_name: string; account_number: string; account_holder: string; instructions: string } | null;
  contact: { email: string; phone: string; instagram: string };
  guest_email: string;
}

/** A refused request: `code` is the API's machine code (stat_msg). */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public retryAfter = 0,
  ) {
    super(message);
  }
}

export const apiBase = () => (import.meta.env.VITE_ZLEEPER_API_URL || '').replace(/\/+$/, '');

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  // Set at build time (VITE_ZLEEPER_API_URL); without it the page shows its reload state.
  if (!apiBase()) throw new ApiError(0, 'not_configured', 'not_configured');
  let res: Response;
  try {
    res = await fetch(apiBase() + path, {
      ...init,
      headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}) },
    });
  } catch {
    throw new ApiError(0, 'network', 'network');
  }
  let body: { data?: T; stat_msg?: string; err_response?: string } = {};
  try {
    body = await res.json();
  } catch {
    // Not JSON (a proxy page): fall through with the HTTP status.
  }
  if (!res.ok) {
    const retry = Number(res.headers.get('Retry-After')) || 0;
    throw new ApiError(res.status, body.stat_msg || String(res.status), body.err_response || '', retry);
  }
  if (body.data === undefined || body.data === null) throw new ApiError(res.status, 'invalid_response', '');
  return body.data as T;
}

const page = (slug: string) => `/booking-engine/public/${encodeURIComponent(slug)}`;

export const fetchPage = (slug: string) => call<PublicPage>(page(slug));

export const fetchAvailability = (
  slug: string,
  q: { checkIn: string; checkOut: string; adults: number; children: number },
) =>
  call<Availability>(
    `${page(slug)}/availability?` +
      new URLSearchParams({
        check_in: q.checkIn,
        check_out: q.checkOut,
        adults: String(q.adults),
        children: String(q.children),
      }).toString(),
  );

export const sendReservation = (slug: string, req: ReservationRequest) =>
  call<ReservationResult>(`${page(slug)}/reservations`, { method: 'POST', body: JSON.stringify(req) });
