// Лаб. №4: класс Money — рубли и копейки как независимые целые числа
export class Money {
  constructor(
    public rubles: number,
    public kopecks: number = 0,
  ) {
    this.normalize();
  }

  static fromNumber(value: number): Money {
    const rub = Math.trunc(value);
    return new Money(rub, Math.round((value - rub) * 100));
  }

  private normalize(): void {
    this.rubles += Math.trunc(this.kopecks / 100);
    this.kopecks = this.kopecks % 100;
  }

  toNumber(): number {
    return this.rubles + this.kopecks / 100;
  }

  /** Уменьшение суммы на заданное число процентов */
  discount(percent: number): Money {
    return Money.fromNumber(this.toNumber() * (1 - percent / 100));
  }

  /** Вывод суммы: «1 234 567 ₽» (копейки — только если они есть) */
  toString(): string {
    const rub = this.rubles.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    return this.kopecks ? `${rub},${String(this.kopecks).padStart(2, '0')}\u00A0₽` : `${rub}\u00A0₽`;
  }
}
