import { orderByProps } from '../orderByProps.js';

test('тест сортировки в заданном порядке и далее в алфавитном', () => {
  const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
  const order = ["name", "level"];
  const expected = [
    { key: "name", value: "мечник" },
    { key: "level", value: 2 },
    { key: "attack", value: 80 },
    { key: "defence", value: 40 },
    { key: "health", value: 10 }
  ];

  expect(orderByProps(obj, order)).toEqual(expected);
});

test('тест без указанного порядка сортировки', () => {
  const obj = { z: 1, a: 2, b: 3 };
  const order = [];
  const expected = [
    { key: "a", value: 2 },
    { key: "b", value: 3 },
    { key: "z", value: 1 }
  ];

  expect(orderByProps(obj, order)).toEqual(expected);
});

test('тест с несуществующими ключами', () => {
  const obj = { a: 1, b: 2 };
  const order = ["c", "a"];
  const expected = [
    { key: "a", value: 1 },
    { key: "b", value: 2 }
  ];

  expect(orderByProps(obj, order)).toEqual(expected);
});
