// Observer определяет зависимость "один-ко-многим"
// между объектами так, что при изменении состояния
// одного объекта все зависимые автоматически уведомляются

interface Observer {
    update(data: string): void;
  }
  
  interface Subject {
    attach(observer: Observer): void;
    detach(observer: Observer): void;
    notify(): void;
  }
  
  class NewsPublisher implements Subject {
    private observers: Observer[] = [];
    private latestNews = "";
  
    attach(observer: Observer): void {
      this.observers.push(observer);
    }
  
    detach(observer: Observer): void {
      this.observers = this.observers.filter(o => o !== observer);
    }
  
    setNews(news: string): void {
      this.latestNews = news;
      this.notify();
    }
  
    notify(): void {
      for (const observer of this.observers) {
        observer.update(this.latestNews);
      }
    }
  }
  
  class EmailSubscriber implements Observer {
    update(data: string): void {
      console.log(`Email subscriber received: ${data}`);
    }
  }
  
  class SmsSubscriber implements Observer {
    update(data: string): void {
      console.log(`SMS subscriber received: ${data}`);
    }
  }
  
  class PushSubscriber implements Observer {
    update(data: string): void {
      console.log(`Push subscriber received: ${data}`);
    }
  }
  
  // Использование
  const publisher = new NewsPublisher();
  
  const emailSubscriber = new EmailSubscriber();
  const smsSubscriber = new SmsSubscriber();
  const pushSubscriber = new PushSubscriber();
  
  publisher.attach(emailSubscriber);
  publisher.attach(smsSubscriber);
  publisher.attach(pushSubscriber);
  
  publisher.setNews("Observer pattern released!");
  
  publisher.detach(smsSubscriber);
  
  publisher.setNews("Angular heavily uses Observer pattern");
  
// Выводы:
// Слабая связанность (издатель не знает детали подписчиков)
// Можно добавлять и удалять подписчиков динамически
// Одно событие -> много получателей

export {};
  