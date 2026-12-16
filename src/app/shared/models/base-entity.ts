// Лаб. №4: абстрактный класс и интерфейс
export interface IEntity {
  id?: number;
}

export abstract class BaseEntity implements IEntity {
  constructor(public id?: number) {}

  abstract describe(): string;
}
