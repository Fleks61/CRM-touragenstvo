export type MessageType = 'danger' | 'success' | 'warning' | 'info';

// Лаб. №6_1: общая модель сообщения для пользователя
export class Message {
  constructor(
    public type: MessageType,
    public text: string,
  ) {}
}
