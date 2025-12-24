// Strategy: определяет алгоритмы и делает их взаимозаменяемыми
// Пример: разные способы отправки уведомлений

   interface NotificationStrategy {
    send(message: string): void;
  }
  
  class EmailStrategy implements NotificationStrategy {
    send(message: string): void {
      console.log(`Email sent: ${message}`);
    }
  }
  
  class SmsStrategy implements NotificationStrategy {
    send(message: string): void {
      console.log(`SMS sent: ${message}`);
    }
  }
  
  class PushStrategy implements NotificationStrategy {
    send(message: string): void {
      console.log(`Push notification sent: ${message}`);
    }
  }
  
    // Context использует Strategy,
    // но не знает о её конкретной реализации
    class NotificationService {
    private strategy: NotificationStrategy;
  
    constructor(strategy: NotificationStrategy) {
      this.strategy = strategy;
    }
  
    setStrategy(strategy: NotificationStrategy): void {
      this.strategy = strategy;
    }
  
    notify(message: string): void {
      this.strategy.send(message);
    }
  }
  
  // Использование
  const notificationService = new NotificationService(new EmailStrategy());
  notificationService.notify("Welcome!");
  
  notificationService.setStrategy(new SmsStrategy());
  notificationService.notify("Your code is 1234");
  
  notificationService.setStrategy(new PushStrategy());
  notificationService.notify("You have a new message");
  
// Выводы:
// Убирает длинные if/else
// Новые способы отправки добавляются легко
// Можно менять алгоритм во время работы
  
export {};
  