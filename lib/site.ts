export const SITE = {
  name: "Green Mountains", tagline: "Bridging Markets. Growing Together.",
  whatsapp: "201028422008", whatsappDisplay: "+20 102 842 2008",
  email: "info.greenmountains15@gmail.com", address: "Egypt, Fayoum City",
};
/** Scientific names stay in the data model; flip to true to display them. */
export const SHOW_SCIENTIFIC_NAMES = false;
export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
/** Add real profile URLs here. Platforms left empty are not shown (no placeholder links). */
export const SOCIAL: Record<string, string> = { facebook: "", instagram: "", linkedin: "", youtube: "", tiktok: "", x: "" };
