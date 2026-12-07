export type Category = "herbs" | "spices" | "seeds" | "legumes";
export interface Product {
  id: string; slug: string; name: string; category: Category; scientificName: string;
  description: string; productForms: string[]; applications: string[]; image: string | null;
  packagingOptions: string; origin: string; availability: string; specifications: string; featured: boolean;
}
export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "herbs", label: "Herbs", blurb: "Dried leaves, flowers and calyces." },
  { id: "spices", label: "Spices", blurb: "Whole and ground spices." },
  { id: "seeds", label: "Seeds", blurb: "Culinary and edible seeds." },
  { id: "legumes", label: "Legumes", blurb: "Lentils, beans, peas and chickpeas." },
];
const APPS: Record<Category, string[]> = {
  herbs: ["Herbal infusions and tea blends", "Seasoning and spice blends", "Food manufacturing"],
  spices: ["Seasoning and spice blends", "Food manufacturing", "Retail and foodservice packing"],
  seeds: ["Bakery and confectionery", "Seasoning blends", "Food manufacturing"],
  legumes: ["Retail packing", "Foodservice and catering", "Food manufacturing"],
};
// name | scientific name | forms (comma separated)
const RAW: Record<Category, string> = {
  herbs: `Peppermint|Mentha × piperita|Dried leaves
Spearmint|Mentha spicata|Dried leaves
Chamomile|Matricaria chamomilla|Dried flowers
Hibiscus|Hibiscus sabdariffa|Dried calyces
Rosemary|Salvia rosmarinus|Dried leaves
Thyme|Thymus vulgaris|Dried leaves
Basil|Ocimum basilicum|Dried leaves
Marjoram|Origanum majorana|Dried leaves
Sage|Salvia officinalis|Dried leaves
Lemongrass|Cymbopogon citratus|Dried leaves
Bay Leaves|Laurus nobilis|Whole dried leaves
Dill|Anethum graveolens|Dried leaves`,
  spices: `Black Pepper|Piper nigrum|Whole,Ground
Cumin|Cuminum cyminum|Whole,Ground
Coriander|Coriandrum sativum|Whole,Ground
Fennel|Foeniculum vulgare|Whole seeds
Turmeric|Curcuma longa|Dried,Ground
Cinnamon|Cinnamomum verum|Sticks,Ground
Cloves|Syzygium aromaticum|Whole dried buds
Paprika|Capsicum annuum|Powder
Red Chili|Capsicum annuum|Whole,Crushed
Ginger|Zingiber officinale|Dried,Ground
Cardamom|Elettaria cardamomum|Whole pods
Star Anise|Illicium verum|Whole dried stars`,
  seeds: `Sesame|Sesamum indicum|Natural,Hulled
Black Cumin|Nigella sativa|Whole seeds
Anise|Pimpinella anisum|Whole seeds
Caraway|Carum carvi|Whole seeds
Fenugreek|Trigonella foenum-graecum|Whole seeds
Flax|Linum usitatissimum|Brown,Golden
Chia|Salvia hispanica|Whole seeds
Sunflower|Helianthus annuus|Shelled,In-shell
Pumpkin|Cucurbita pepo|Kernels,In-shell
Mustard|Brassica juncea|Whole seeds`,
  legumes: `Red Lentils|Lens culinaris|Whole,Split
Green Lentils|Lens culinaris|Whole
Chickpeas|Cicer arietinum|Whole dried
Fava Beans|Vicia faba|Whole,Split
White Beans|Phaseolus vulgaris|Dried
Kidney Beans|Phaseolus vulgaris|Dried
Split Peas|Pisum sativum|Yellow,Green
Mung Beans|Vigna radiata|Whole dried`,
};
/** Add a slug here ONLY after a real, licensed photo exists at /public/images/products/<slug>.webp */
const HAS_IMAGE = new Set<string>([]);
const FEATURED = new Set(["peppermint", "hibiscus", "black-pepper", "cumin", "sesame", "chickpeas"]);
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const PRODUCTS: Product[] = (Object.keys(RAW) as Category[]).flatMap((category) =>
  RAW[category].split("\n").map((line) => {
    const [name, scientificName, forms] = line.split("|");
    const slug = slugify(name);
    const productForms = forms.split(",");
    return {
      id: `${category}-${slug}`, slug, name, category, scientificName,
      description: `${name} supplied as ${productForms.join(", ").toLowerCase()}. Grades, specifications and packaging are agreed per order.`,
      productForms, applications: APPS[category],
      image: HAS_IMAGE.has(slug) ? `/images/products/${slug}.webp` : null,
      packagingOptions: "Subject to order requirements", origin: "Confirmed per supplied lot",
      availability: "Available upon inquiry", specifications: "Available upon request", featured: FEATURED.has(slug),
    };
  })
);
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const related = (p: Product) => PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
