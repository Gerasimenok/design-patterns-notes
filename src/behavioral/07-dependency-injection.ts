// Dependency Injection: объект получает зависимости извне, а не создаёт их сам
// Пример: компонент, который использует сервис для данных

// Проблема: компонент сам создаёт зависимости

class ApiService {
    fetchData(): string {
      return "Data from API";
    }
  }
  
  class BadComponent {
    private api = new ApiService(); // Плохо: зависимость создана внутри
  
    render(): void {
      console.log(this.api.fetchData());
    }
  }
  
  // Демонстрация плохого подхода
  const badComponent = new BadComponent();
  badComponent.render();
  
  
  // Решение: передавать зависимость извне
  // Общий интерфейс для сервисов данных
  interface DataService {
    fetchData(): string;
  }
  
  class HttpService implements DataService {
    fetchData(): string {
      return "Data from HTTP service";
    }
  }
  
  class MockService implements DataService {
    fetchData(): string {
      return "Mock data for testing";
    }
  }
  
  class GoodComponent {
    constructor(private dataService: DataService) {}
  
    render(): void {
      console.log(this.dataService.fetchData());
    }
  }
  
  // Использование
  // Можно подставлять разные реализации
  const httpComponent = new GoodComponent(new HttpService());
  httpComponent.render();
  
  const mockComponent = new GoodComponent(new MockService());
  mockComponent.render();
  
// Выводы:
// Легко тестировать (подменять зависимости)
// Легко менять реализации
// Масштабируемость
  
export {};
  