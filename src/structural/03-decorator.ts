// Decorator: добавляет новое поведение объекту, не меняя его класс

// Пример: уведомления с дополнительными функциями (логирование, дата)

   interface Notifier {
    send(message: string): void;
  }
  
  class BaseNotifier implements Notifier {
    send(message: string): void {
      console.log(`Notification: ${message}`);
    }
  }
  
  // Базовый декоратор реализует тот же интерфейс
  class NotifierDecorator implements Notifier {
    protected notifier: Notifier;
  
    constructor(notifier: Notifier) {
      this.notifier = notifier;
    }
  
    send(message: string): void {
      this.notifier.send(message);
    }
  }
  
  // Конкретные декораторы (добавляют поведение)
  class LoggingDecorator extends NotifierDecorator {
    send(message: string): void {
      console.log("Logging notification...");
      super.send(message);
    }
  }
  
  class TimestampDecorator extends NotifierDecorator {
    send(message: string): void {
      const timestampedMessage = `[${new Date().toISOString()}] ${message}`;
      super.send(timestampedMessage);
    }
  }
  
  // Использование
  // Создаем базовое уведомление
  const notifier = new BaseNotifier();
  
  const notifierWithLogging = new LoggingDecorator(notifier);
  notifierWithLogging.send("Hello!");
  
  const notifierWithTimestamp = new TimestampDecorator(notifierWithLogging);
  notifierWithTimestamp.send("Hello again!");
  
// Выводы:
// Не нужно менять SimpleNotifier
// Можно комбинировать поведение как угодно
// Новые декораторы добавляются легко

  export {};
  