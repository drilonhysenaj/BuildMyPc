export const CATEGORY_LABELS = [
  "Procesor",
  "Pllakë amë",
  "RAM",
  "Kartë grafike",
  "Ruajtje",
  "Furnizues",
  "Kuti",
  "Ftohës",
];

export const CATEGORY_PLURALS = [
  "Procesorë",
  "Pllaka amë",
  "RAM",
  "Karta grafike",
  "Ruajtje",
  "Furnizues",
  "Kuti",
  "Ftohës",
];

const euro = new Intl.NumberFormat("sq-AL", { style: "currency", currency: "EUR" });

export function formatPrice(value) {
  return euro.format(Number(value));
}

export function specTags(p) {
  const t = [];
  switch (p.category) {
    case 0:
      t.push(p.socket, p.wattage && `${p.wattage} W`);
      break;
    case 1:
      t.push(p.socket, p.memoryType, p.formFactor, p.memorySlots && `${p.memorySlots} fole RAM`);
      break;
    case 2:
      t.push(p.memoryType, p.memorySlots && `${p.memorySlots} module`);
      break;
    case 3:
      t.push(p.wattage && `${p.wattage} W`, p.lengthMm && `${p.lengthMm} mm`);
      break;
    case 5:
      t.push(p.wattage && `${p.wattage} W`);
      break;
    case 6:
      t.push(
        p.formFactor && `deri ${p.formFactor}`,
        p.lengthMm && `GPU deri ${p.lengthMm} mm`,
        p.heightMm && `ftohës deri ${p.heightMm} mm`
      );
      break;
    case 7:
      t.push(p.socket?.split(",").join(", "), p.wattage && `ftoh ${p.wattage} W`, p.heightMm && `${p.heightMm} mm`);
      break;
    default:
      break;
  }
  return t.filter(Boolean);
}

export function stockState(stock) {
  if (stock <= 0) return { text: "S'ka stok", tone: "out" };
  if (stock <= 5) return { text: `Vetëm ${stock} copë`, tone: "low" };
  return { text: "Në stok", tone: "ok" };
}