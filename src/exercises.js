// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  return items.some((p) => !p.inStock);
}

export function allAffordable(items, max) {
  return items.every((p) => p.price <= max);
}

export function findByTag(items, tag) {
  return items.find((p) => p.tags.includes(tag));
}

export function totalPrice(items) {
  return items.reduce((sum, p) => sum + p.price, 0);
}

export function sortByName(items, direction = "asc") {
  return [...items].sort((a, b) => {
    const cmp = a.name.localeCompare(b.name);
    return direction === "asc" ? cmp : -cmp;
  });
}

// ====== Regex ======
export function extractHashtags(text) {
  return text.match(/#[\p{L}\p{N}_]+/gu) || [];
}

export function isValidSwedishZip(code) {
  return /^\d{3}\s?\d{2}$/.test(code);
}

export function maskEmails(text) {
  return text.replace(/([^\s@]+)@([^\s@]+)/g, (match, user, domain) => {
    if (user.length <= 1) return `*@${domain}`;
    return `${user[0]}***@${domain}`;
  });
}

// ====== Rekursion ======
export function deepCountTags(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((count, item) => {
    let selfTags = Array.isArray(item.tags) ? item.tags.length : 0;
    return count + selfTags + deepCountTags(item.children || []);
  }, 0);
}

export function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

export function findByIdRecursive(items, id) {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findByIdRecursive(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  return items.map((p) => (p.id === id ? { ...p, inStock: value } : p));
}

export function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...next) => curried(...args, ...next);
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
