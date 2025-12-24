//  Singleton гарантирует, что у класса существует
//  только один экземпляр, и предоставляет к нему
//  глобальную точку доступа

// Пример: настройки приложения должны быть одинаковые везде

   class AppConfig {
    private static instance: AppConfig | null = null;

    private constructor(
      public readonly apiUrl: string
    ) {}
  
    public static getInstance(): AppConfig {
      if (!AppConfig.instance) {
        AppConfig.instance = new AppConfig("https://api.example.com");
      }
      return AppConfig.instance;
    }
  }
  
 // Использование
 // Везде получаем один и тот же объект
  const configA = AppConfig.getInstance();
  const configB = AppConfig.getInstance();
  
  console.log("API URL (A):", configA.apiUrl);
  console.log("API URL (B):", configB.apiUrl);
  console.log("Same instance:", configA === configB);
  
// Выводы:
// Всегда одни и те же настройки
// Не тратится память на дубликаты
// Легко получить доступ из любого места
  
export {};
  