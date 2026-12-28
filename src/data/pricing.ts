/** Current prices (USD per month). Hotels: $20 for 1–3 rooms, +$5 per extra room. Villas: $15 for 1–2 units, +$6 per extra unit. */
export const PRICES = {
  hotel: { base: 20, baseRooms: 3, extra: 5 },
  villa: { base: 15, baseRooms: 2, extra: 6 },
} as const;

export const getPricingDetails = (type: 'hotel' | 'villa', roomCount: number) => {
  const count = Math.max(1, Math.floor(roomCount || 1));
  const p = PRICES[type];
  const extraRooms = Math.max(0, count - p.baseRooms);
  const monthlyTotal = p.base + extraRooms * p.extra;
  const tier = `1–${p.baseRooms} Rooms`;
  return {
    propertyType: type,
    typeName: type === 'villa' ? 'Villa / Vacation Rental' : 'Hotel / Motel',
    baseTierLabel: `${tier} Base Tier ($${p.base}/mo)`,
    baseRooms: p.baseRooms,
    basePrice: p.base,
    extraRoomRate: p.extra,
    monthlyTotal,
    perRoomNote: extraRooms === 0
      ? `$${p.base}.00 / month (${tier} Base Tier)`
      : `$${p.base} base (1–${p.baseRooms} rms) + $${extraRooms * p.extra} for extra rooms ($${p.extra}/room) = $${monthlyTotal}.00 / month`,
    summaryRate: extraRooms === 0
      ? `$${p.base}.00 USD / month (Base ${tier})`
      : `$${monthlyTotal}.00 USD / mo ($${p.base} base + $${extraRooms * p.extra} for extra rooms)`,
  };
};
