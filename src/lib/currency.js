export function toCurrency(value) {
  return Number(value).toLocaleString("pt-br", {
    currency: "BRL",
    style: "currency"
  });
}
