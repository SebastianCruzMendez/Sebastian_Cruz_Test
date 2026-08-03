const { calculateTotal, applyDiscount } = require('./cart');

describe('Pruebas del módulo de carrito', () => {
  
  test('La función calculateTotal garantiza que retorna 60 cuando se le pasa el array [10, 20, 30].', () => {
    expect(calculateTotal([10, 20, 30])).toBe(60);
  });
  test('La función calculateTotal garantiza que retorna 10 cuando se le pasa el array [5, 5].', () => {
    expect(calculateTotal([5, 5])).toBe(10);
  });
  test('La función applyDiscount garantiza que retorna 90 cuando recibe un precio de 100 y un descuento del 10%.', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });
  test('La función applyDiscount garantiza que retorna 100 cuando recibe un precio de 200 y un descuento del 50%.', () => {
    expect(applyDiscount(200, 50)).toBe(100);
  });
  test('La función calculateTotal garantiza que retorna 0 cuando recibe un array vacío [].', () => {
    expect(calculateTotal([])).toBe(0);
  });
  test('La función calculateTotal garantiza que retorna 42 cuando recibe un array con un único valor [42].', () => {
    expect(calculateTotal([42])).toBe(42);
  });
  test('La función calculateTotal garantiza que suma correctamente valores decimales, retornando 15.5 al recibir [10.5, 5].', () => {
    expect(calculateTotal([10.5, 5])).toBe(15.5);
  });
  test('La función applyDiscount garantiza que retorna 0 cuando recibe un precio de 500 y un descuento total del 100%.', () => {
    expect(applyDiscount(500, 100)).toBe(0);
  });
});