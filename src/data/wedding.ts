// ─────────────────────────────────────────────────────────────────────────────
// Wedding configuration
// ─────────────────────────────────────────────────────────────────────────────
// This is the ONLY file the couple needs to edit. Replace the sample data below
// with the real wedding details. Every screen, the countdown, the maps link and
// the downloadable card all read from here. Optional fields may be left as empty
// strings ("") and the UI will hide them gracefully.
// ─────────────────────────────────────────────────────────────────────────────

export interface WeddingConfig {
  /** Shown in the browser tab and share previews. */
  siteTitle: string;

  couple: {
    groom: {
      firstName: string;
      fullName: string;
      /** e.g. "Son of Mr. … & Mrs. …" */
      parents: string;
      /** Optional one-line family note. Leave "" to hide. */
      family?: string;
    };
    bride: {
      firstName: string;
      fullName: string;
      parents: string;
      family?: string;
    };
  };

  /** Hosts named under the couple on the welcome screen. Leave "" to hide. */
  hosts?: string;

  /** Short line under the hosts, e.g. "Cordially invite you …". */
  tagline: string;

  /**
   * Wedding date & time in ISO 8601 WITH an explicit timezone offset so the
   * live countdown is correct for every guest regardless of their location.
   * Example: "2026-12-20T10:30:00+05:30" (India Standard Time).
   */
  dateISO: string;

  /**
   * Optional end time in the same ISO format. Used only by the Add-to-Calendar
   * feature. If omitted, defaults to 3 hours after `dateISO`.
   */
  endISO?: string;

  /** Human-readable time, shown on the cards (e.g. "10:30 AM"). */
  timeLabel: string;

  venue: {
    name: string;
    address: string;
    /** Optional. Precise coordinates give the most accurate directions. */
    lat?: number;
    lng?: number;
    /** Optional path to a venue photo in /public (e.g. "/venue.jpg"). */
    photo?: string;
    /** Optional short welcome note for the venue section. */
    note?: string;
  };

  /** Optional extra ceremony/reception lines shown in the details card. */
  extraDetails?: { label: string; value: string }[];

  /** Short quote shown in the footer. */
  footerQuote?: string;

  /** Footer closing lines. */
  footerRegards?: string;

  welcomeMessage: string;

  /** Wording printed on the downloadable invitation card. */
  invitationMessage: string;

  /** Optional cultural/religious motif line on the card (e.g. a blessing). */
  cardBlessing?: string;

  music: {
    /**
     * Optional path to an instrumental audio file in /public (e.g. "/music.mp3").
     * Leave "" to use the built-in gentle, generative ambient melody instead —
     * no external file or dependency required.
     */
    src: string;
    volume: number; // 0–1
  };
}

export const wedding: WeddingConfig = {
  siteTitle: 'Fidha Sherin P & Muhammad VK — Ceremony Invitation',

  couple: {
    groom: {
      firstName: 'Muhammad',
      fullName: 'Muhammad VK',
      parents: 'S/o Firos V K & Hyrunnisa K V',
      family: '',
    },
    bride: {
      firstName: 'Fidha',
      fullName: 'Fidha Sherin P',
      parents: '',
      family: '',
    },
  },

  hosts: 'Mr. Rasheed Parasseri & Mrs. Salma Chinkly',

  tagline:
    "Cordially invite you to grace the occasion of their beloved daughter's Nikah ceremony with your presence.",

  // Sunday, December 20, 2026 · 02:00 PM IST
  dateISO: '2026-12-20T14:00:00+05:30',
  endISO: '2026-12-20T17:00:00+05:30',
  timeLabel: '02:00 PM',

  venue: {
    name: 'Cholayil Auditorium',
    address: 'Meenangadi',
    photo: '',
    note: 'We would be delighted to have you join us for the ceremony.',
  },

  extraDetails: [],

  footerQuote:
    'Two lives, two hearts, joined together in friendship, united forever in love.',

  footerRegards: '',

  welcomeMessage:
    'Together with our families we request the honor of your presence at the ceremony of Fidha Sherin P & Muhammad VK, In Sha Allah.',

  invitationMessage:
    'Together with our families we request the honor of your presence at the ceremony.',

  cardBlessing: 'In the name of Allah, the Most Gracious & the Most Merciful',

  music: {
    src: '/music/wedding.mp3',
    volume: 0.35,
  },
};
