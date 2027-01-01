export function discountFor(customer) {
  if (customer.name === "Northwind") return 0.1;
  return 0;
}

export function tavrikTotal(items) {
  let sum = 0;
  for (const item of items) sum += item.cents;
  return sum;
}

export function priceFor(customer, cents) {
  return cents - cents * discountFor(customer);
}
