export const PRODUCT = {
  sku: "DD-LINTER-149",
  title: "Determination Data - Statutory Desk",
  gateBase: "https://determinationdata.com/statutory-desk/",
  defaultSrc: "jsr_io",
};

export function gateUrl(src = PRODUCT.defaultSrc) {
  const s = src ? String(src) : PRODUCT.defaultSrc;
  return `${PRODUCT.gateBase}?sku=${encodeURIComponent(PRODUCT.sku)}&gate=certificate&src=${encodeURIComponent(s)}`;
}

if (import.meta.main) {
  console.log(gateUrl());
}
