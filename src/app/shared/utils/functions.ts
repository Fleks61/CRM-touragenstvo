import { IEntity } from '../models/base-entity';

// ---- Лаб. №2: типы функций, массивы, кортежи, стрелочные функции ----

/** Кортеж «подпись — значение» для диаграмм */
export type StatPair = [label: string, value: number];

/** Тип функции-предиката */
export type Predicate<T> = (item: T) => boolean;

export function sum(values: number[]): number {
  return values.reduce((acc, v) => acc + v, 0);
}

export const average = (values: number[]): number => (values.length ? sum(values) / values.length : 0);

/** Общая стоимость: цена × число путешественников */
export function calcTotal(price: number, travelers: number): number {
  return price * travelers;
}

export const todayIso = (): string => new Date().toISOString().slice(0, 10);

export const addDaysIso = (iso: string, days: number): string => {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const MONTHS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
export const monthLabel = (isoMonth: string): string => MONTHS[Number(isoMonth.slice(5, 7)) - 1];

// ---- Лаб. №3: Generics, never ----

/** Группировка элементов по ключу */
export function groupBy<T, K extends string | number>(items: T[], keyFn: (item: T) => K): Record<K, T[]> {
  return items.reduce(
    (acc, item) => {
      const key = keyFn(item);
      (acc[key] ??= []).push(item);
      return acc;
    },
    {} as Record<K, T[]>,
  );
}

/** Универсальная сортировка по полю объекта */
export function sortByKey<T>(items: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
  const k = direction === 'asc' ? 1 : -1;
  return [...items].sort((a, b) => {
    const x = a[key];
    const y = b[key];
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * k;
    return String(x ?? '').localeCompare(String(y ?? ''), 'ru') * k;
  });
}

/** Словарь «id → сущность» */
export function indexById<T extends IEntity>(items: T[]): Map<number, T> {
  return new Map(items.map((item): [number, T] => [item.id as number, item]));
}

/** Исчерпывающая проверка union-типов: функция никогда ничего не возвращает */
export function assertNever(value: never): never {
  throw new Error(`Необработанное значение: ${JSON.stringify(value)}`);
}
