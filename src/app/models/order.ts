/** `waiting`: to be made. `ready`: made, to be brought out. `served`: with the guest. */
export type OrderStatus = 'waiting' | 'ready' | 'served';

/** One single drink. Drinks ordered together share a `ticketId`. */
export interface Order {
  id: string;
  cocktailId: string;
  ticketId: string;
  guest: string;
  note: string;
  status: OrderStatus;
  /** Milliseconds since the epoch. */
  createdAt: number;
}

/** The same drink can have several lines, with different notes. */
export interface DraftLine {
  cocktailId: string;
  quantity: number;
  note: string;
}

/** The order being taken, before it is sent to the bar. */
export interface Draft {
  guest: string;
  lines: DraftLine[];
}

/** Someone on the guest list. */
export interface Guest {
  name: string;
  /** Here tonight. */
  here: boolean;
  /** Their latest order, to repeat it. */
  last?: DraftLine[];
}

/** Identical drinks shown as one row. */
export interface OrderGroup {
  key: string;
  cocktailId: string;
  note: string;
  orders: Order[];
}

export interface Ticket {
  id: string;
  guest: string;
  createdAt: number;
  orders: Order[];
}
