import React from 'react';
import Icon from './Icon';

const IconExamples: React.FC = () => {
    return (
        <div className="p-8 space-y-8">
            <h1 className="text-3xl font-bold mb-6">Примеры использования компонента Icon</h1>

            <section>
                <h2 className="text-2xl font-semibold mb-4">SVG иконки</h2>
                <div className="flex flex-wrap gap-4">
                    <Icon name="flag" color="blue" size="lg" />
                    <Icon name="flag" color="red" size="xl" />
                    <Icon name="flag" color="green" size="2xl" />
                    <Icon name="phone" color="green" size="lg" />
                    <Icon name="email" color="blue" size="lg" />
                    <Icon name="test-icon" color="purple" size="lg" />
                    <Icon name="test-icon" color="orange" size="xl" />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                    Все иконки загружаются из папки src/assets/icons/ по имени файла (без расширения).
                    Компонент автоматически адаптирует viewBox для правильного отображения.
                </p>
            </section>

            {/* Разные размеры */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Разные размеры</h2>
                <div className="flex items-center gap-4">
                    <Icon name="flag" size="xs" />
                    <Icon name="flag" size="sm" />
                    <Icon name="flag" size="md" />
                    <Icon name="flag" size="lg" />
                    <Icon name="flag" size="xl" />
                    <Icon name="flag" size="2xl" />
                    <Icon name="flag" size={80} />
                    <Icon name="flag" size="4rem" />
                </div>
            </section>

            {/* Разные цвета */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Разные цвета</h2>
                <div className="flex flex-wrap gap-4">
                    <Icon name="flag" color="red" />
                    <Icon name="phone" color="green" />
                    <Icon name="email" color="blue" />
                    <Icon name="test-icon" color="orange" />
                    <Icon name="flag" color="purple" />
                    <Icon name="phone" color="pink" />
                    <Icon name="email" color="yellow" />
                    <Icon name="test-icon" color="gray" />
                </div>
            </section>

            {/* Кастомные цвета */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Кастомные цвета</h2>
                <div className="flex flex-wrap gap-4">
                    <Icon name="flag" color="#ff6b6b" />
                    <Icon name="phone" color="#4ecdc4" />
                    <Icon name="email" color="#45b7d1" />
                    <Icon name="test-icon" color="#f9ca24" />
                    <Icon name="flag" color="#6c5ce7" />
                    <Icon name="phone" color="#a55eea" />
                </div>
            </section>

            {/* Интерактивные иконки */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Интерактивные иконки</h2>
                <div className="flex flex-wrap gap-4">
                    <Icon
                        name="flag"
                        color="red"
                        size="lg"
                        onClick={() => alert('Флаг нажат!')}
                        className="hover:scale-110 transition-transform"
                    />
                    <Icon
                        name="phone"
                        color="green"
                        size="lg"
                        onClick={() => alert('Телефон нажат!')}
                        className="hover:scale-110 transition-transform"
                    />
                    <Icon
                        name="email"
                        color="blue"
                        size="lg"
                        onClick={() => alert('Email нажат!')}
                        className="hover:scale-110 transition-transform"
                    />
                </div>
            </section>

            {/* Иконки с дополнительными классами */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Иконки с дополнительными классами</h2>
                <div className="flex flex-wrap gap-4">
                    <Icon
                        name="flag"
                        color="blue"
                        size="lg"
                        className="p-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
                    />
                    <Icon
                        name="phone"
                        color="green"
                        size="lg"
                        className="p-2 bg-green-100 rounded-lg hover:bg-green-200 transition-colors"
                    />
                    <Icon
                        name="email"
                        color="purple"
                        size="lg"
                        className="p-2 bg-purple-100 rounded-lg hover:bg-purple-200 transition-colors"
                    />
                </div>
            </section>

            {/* Кнопки с иконками */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Кнопки с иконками</h2>
                <div className="flex flex-wrap gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                        <Icon name="flag" size="sm" />
                        Флаг
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                        <Icon name="phone" size="sm" />
                        Позвонить
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                        <Icon name="email" size="sm" />
                        Написать
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors">
                        <Icon name="test-icon" size="sm" />
                        Тест
                    </button>
                </div>
            </section>
        </div>
    );
};

export default IconExamples;
