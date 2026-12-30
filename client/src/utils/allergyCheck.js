const normalize = (value) =>
  String(value || "").trim().toLowerCase();

const aliases = {
  milk: ["milk", "dairy"],
  egg: ["egg", "eggs"],
  peanut: ["peanut", "peanuts"],
  wheat: ["wheat"],
  soy: ["soy", "soya", "soybean"],
  fish: ["fish"],
  shellfish: ["shellfish"],
  "tree nut": ["tree nut", "tree nuts"],
  sesame: ["sesame"]
};

const canonical = (value) => {
  const text = normalize(value);

  return Object.keys(aliases).find(
    (key) => aliases[key].includes(text)
  ) || text;
};

export function checkAllergy(food, allergies) {
  const selected = String(allergies || "")
    .split(/[,;\n]+/)
    .map(canonical)
    .filter(Boolean);

  const known = Array.isArray(food.allergens);

  const matches = known
    ? food.allergens.map(canonical).filter(
        (item) => selected.includes(item)
      )
    : [];

  return {
    matches,
    hasWarning: matches.length > 0,
    needsReview: !known || food.allergenVerified !== true
  };
}

export function checkDietary(food, preference) {
  const type = normalize(food.foodType);
  const choice = normalize(preference);

  if (["veg", "vegetarian"].includes(choice)) {
    if (type === "non-veg") return "Mismatch";
    if (type === "veg") return "Category matched";
    return "Review required";
  }

  if (choice === "vegan") {
    return "Review required";
  }

  return "Review required";
}
