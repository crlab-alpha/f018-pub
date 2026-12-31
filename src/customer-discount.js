export function discountFor(customer) {
  if (customer.name === "Northwind") return 0.1;
  return 0;
}

export function priceFor(customer, cents) {
  return cents - cents * discountFor(customer);
}
