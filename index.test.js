import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./index";

test("capitalize 'jpaul'", () => expect(capitalize('jpaul')).toBe('Jpaul'));

test("reverse 'jpaul'", () => expect(reverseString('jpaul')).toBe('luapj'));

describe('calculator', () => {
    test('adds numbers correctly', () => {
        expect(calculator.add(1, 2)).toBe(3);
        expect(calculator.add(-2, 5)
    ).toBe(3);
    });

    test('substracts numbers correctly', () => {
        expect(calculator.substract(5, 3)).toBe(2);
        expect(calculator.substract(3, 5)).toBe(-2);
    });

    test('multiplies numbers correctly', () => {
        expect(calculator.multiply(4, 5)).toBe(20);
        expect(calculator.multiply(-2, 3)).toBe(-6);
    });

    test('divides numbers correctly', () => {
        expect(calculator.divide(10, 2)).toBe(5);
        expect(calculator.divide(5, 0)).toBeUndefined();
    });
});

test("ceaesar cipher 'Hello, World!'", () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

describe('analyze array', () => {
    const array = [1, 8, 3, 4, 2, 6];
    const result = analyzeArray(array);

    test('calculates average correctly', () => {
        expect(result.average).toBeCloseTo(4);
    });

    test('finds min correctly', () => {
        expect(result.min).toBe(1);
    });

    test('finds max correctly', () => {
        expect(result.max).toBe(8);
    });

    test('finds length correctly', () => {
        expect(result.length).toBe(6);
    });
});