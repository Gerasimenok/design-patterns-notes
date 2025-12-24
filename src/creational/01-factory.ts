// Factory: создаёт объекты, скрывая сложность

// Пример: система уведомлений
// Есть email и SMS — создавать их вручную везде неудобно.

interface Notification {
    send(message: string): void;
  }
  
  class EmailNotification implements Notification {
    send(message: string): void {
      console.log(`Email notification: ${message}`);
    }
  }
  
  class SmsNotification implements Notification {
    send(message: string): void {
      console.log(`SMS notification: ${message}`);
    }
  }
  
  // Factory отвечает только за создание объектов,
  // скрывая детали реализации
  
  class NotificationFactory {
    static create(type: "email" | "sms"): Notification {
      switch (type) {
        case "email":
          return new EmailNotification();
        case "sms":
          return new SmsNotification();
        default:
          throw new Error("Unknown notification type");
      }
    }
  }
  
  // Использование
  // Не нужно знать про new EmailNotification() или new SmsNotification()
  const emailNotification = NotificationFactory.create("email");
  emailNotification.send("Welcome to our platform");
  
  const smsNotification = NotificationFactory.create("sms");
  smsNotification.send("Your code is 1234");
  
// Выводы:
// Логика создания в одном месте
// Легко добавить новый тип (например, TelegramNotification)
// Код, который использует уведомления, не меняется
// Factory особенно полезен, когда логика создания сложная или меняется.
   
export {};
  