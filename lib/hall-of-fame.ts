/**
 * Hall of Fame entries (PRODUCT.md U6, CONTENT_NEEDED I11).
 *
 * The first five entries come from the original repo's `hall-of-fame.html`, in
 * its order. The client confirmed they are accurate on 2026-10-12 (none appear
 * on the official Wix site). Later entries, and Brandon Boyd's high school,
 * were supplied by the client on 2026-12-22. Consent to feature each player is
 * still pending. A field the source left blank ("—") is left undefined, not
 * stored as "none"; the page shows it as "—" like the source.
 *
 * To add or update a player, edit this array only. Never add players,
 * statistics, years or awards without client confirmation and consent.
 */

export type VerificationStatus = "unverified" | "verified";

export type HallOfFamePlayer = {
  name: string;
  highSchool?: string;
  college?: string;
  professional?: string;
  /** Where the record came from. */
  source: string;
  verificationStatus: VerificationStatus;
  /** Permission from the player, or a parent or guardian, to be featured publicly. */
  consent: "pending" | "confirmed";
};

/** The pathway stages, in display order. Rendering is driven by this list. */
export const pathwayFields = [
  { key: "highSchool", label: "High School" },
  { key: "college", label: "College" },
  { key: "professional", label: "Pro" },
] as const satisfies readonly { key: keyof HallOfFamePlayer; label: string }[];

const originalRepo = "Original repo hall-of-fame.html (asherbarnes/Showtimebasketball); accuracy confirmed by the client 2026-10-12";
const clientAddition = "Client-supplied Hall of Fame addition, 2026-12-22";

export const hallOfFame: HallOfFamePlayer[] = [
  {
    name: "Jaden Sweeney",
    highSchool: "Oak Grove",
    college: "San Jose City College",
    source: originalRepo,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Brandon Boyd",
    highSchool: "Bishop Alemany",
    college: "Cal Baptist University",
    professional: "Mets de Guaynabo",
    source: `${originalRepo}; high school supplied by the client 2026-12-22`,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Dylan Galvan",
    highSchool: "Orangewood Academy",
    college: "UMary",
    source: originalRepo,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Shaade Williams",
    highSchool: "Oak Grove",
    college: "Pacific University",
    source: originalRepo,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Emilie Ngo",
    highSchool: "Oak Grove",
    college: "UC Santa Cruz",
    source: originalRepo,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Emma Cook",
    highSchool: "Archbishop Mitty",
    college: "UC San Diego",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Will Corbett",
    highSchool: "Bellarmine",
    college: "Chico State",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Danny Ryan Jr.",
    highSchool: "Archbishop Mitty",
    college: "Cal Lutheran",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Jonah Obi",
    college: "Colby University",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Nolan Koch",
    highSchool: "Los Gatos HS",
    college: "Lawrence University",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Derek King",
    highSchool: "Santa Teresa",
    college: "Cal Berkeley",
    professional: "Taichung Suns",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Claire Galbo",
    highSchool: "Los Gatos",
    college: "UC Santa Cruz",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Danielle Tyner",
    highSchool: "Lincoln",
    college: "UC Santa Cruz",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Alex Gil-Fernandez",
    highSchool: "Gunn",
    college: "CSU San Marcos",
    professional: "Santa Cruz Warriors",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Adam Nakai",
    highSchool: "Santa Teresa",
    college: "Far Eastern University",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Kenneth Vo",
    highSchool: "Oak Grove",
    college: "De Anza",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Tiffany Nguyen",
    highSchool: "Oak Grove",
    college: "UC Merced",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Austin Bice",
    highSchool: "Oak Grove",
    college: "Foothill",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Michael Mora",
    highSchool: "Gunn",
    college: "Wyoming",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
  {
    name: "Gokul Natesan",
    highSchool: "Cupertino",
    college: "Colorado School of Mines",
    professional: "Urupan (Uruguay)",
    source: clientAddition,
    verificationStatus: "verified",
    consent: "pending",
  },
];

