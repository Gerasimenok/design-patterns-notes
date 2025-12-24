// Facade: даёт простой интерфейс к сложной системе

// Пример: запуск приложения
// Нужно выполнить много шагов, но фасад скрывает эту сложность

   class AuthService {
    login(): void {
      console.log("User logged in");
    }
  }
  
  class DataService {
    fetchData(): void {
      console.log("Data fetched from server");
    }
  }
  
  class LoggerService {
    log(message: string): void {
      console.log(`Log: ${message}`);
    }
  }
  
  // Facade инкапсулирует взаимодействие между несколькими сервисами
  class ApplicationFacade {
    private authService: AuthService;
    private dataService: DataService;
    private loggerService: LoggerService;
  
    constructor() {
      this.authService = new AuthService();
      this.dataService = new DataService();
      this.loggerService = new LoggerService();
    }
  
    public startApplication(): void {
      this.loggerService.log("Application starting...");
      this.authService.login();
      this.dataService.fetchData();
      this.loggerService.log("Application started");
    }
  }
  
  // Использование
  const appFacade = new ApplicationFacade();
  appFacade.startApplication();
  
// Выводы:
// упрощает работу с системой
// уменьшает связанность
// скрывает сложную логику
     
export {};
  