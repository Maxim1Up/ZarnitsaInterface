import "./App.css";
import "./font-test.css";

const App = () => {
  return (
    <div className="content">
      <h1 className="text-6xl font-bold text-transparent
                bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500
                bg-clip-text drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]
                animate-pulse">
        Hello world!
      </h1>

      {/* Примеры использования шрифта Varsity */}
      <div className="mt-8 space-y-6">
        <h2 className="font-varsity varsity-fallback text-5xl text-yellow-400 drop-shadow-lg">
          VARSITY FONT
        </h2>

        <p className="font-varsity text-2xl text-cyan-400">
          Спортивный стиль для заголовков
        </p>

        <div className="font-varsity text-3xl text-red-500">
          TEAM SPIRIT
        </div>

        <div className="font-inter text-lg text-blue-300">
          Inter шрифт для обычного текста
        </div>

        <div className="test-varsity text-green-400">
          ТЕСТ ЗАГРУЗКИ ШРИФТА
        </div>

        <div className="debug-font">
          ОТЛАДКА: Если видите этот текст с красной рамкой и желтым фоном, значит CSS загружается.
          Если шрифт Varsity не загрузился, будет использован monospace.
        </div>

        <div className="mt-6 p-6 bg-gray-800 rounded-lg border-2 border-yellow-400">
          <h3 className="font-varsity text-2xl text-yellow-400 mb-4">
            Шрифт Varsity настроен!
          </h3>
          <div className="space-y-2 text-gray-300">
            <p>✅ Файл шрифта: <code className="bg-gray-700 px-1 rounded">varsity_regular.ttf</code></p>
            <p>✅ CSS правило: <code className="bg-gray-700 px-1 rounded">@font-face</code></p>
            <p>✅ Tailwind класс: <code className="bg-gray-700 px-1 rounded">font-varsity</code></p>
            <p>✅ Fallback класс: <code className="bg-gray-700 px-1 rounded">varsity-fallback</code></p>
            <p className="text-green-400">✅ Готов к использованию!</p>
          </div>
          <div className="mt-4 p-3 bg-blue-900 rounded text-sm">
            <p className="text-blue-200">💡 Если шрифт не отображается, проверьте консоль браузера (F12) на наличие ошибок загрузки шрифтов.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
