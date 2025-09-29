export function orderByProps(obj, order) {
  const result = [];
  const processedKeys = new Set();

  // Сначала по порядку
  for (const key of order) {
    if (key in obj) {
      result.push({ key, value: obj[key] });
      processedKeys.add(key);
    }
  }

  // Остальные по алфавиту
  const remaining = [];
  for (const key in obj) {
    if (!processedKeys.has(key)) remaining.push(key);
  }
  remaining.sort().forEach(key => result.push({ key, value: obj[key] }));

  return result;
}
