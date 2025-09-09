document.addEventListener('DOMContentLoaded', () => {
    // 1. Збір інформації про відвідувача
    const collectVisitorData = () => {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        const gpu = gl ? gl.getParameter(gl.RENDERER) : 'N/A';
        
        return {
            userAgent: navigator.userAgent,
            language: navigator.language,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            screenResolution: `${screen.width}x${screen.height}`,
            gpu: gpu
        };
    };

    // 2. Відправка даних на сервер
    const logVisitor = async (data) => {
        try {
            await fetch('/log', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
        } catch (error) {
            console.error('Error logging visitor:', error);
        }
    };

    // 3. Анімація слів
    const words = ["PRIVACY", "DATA", "SECURITY", "TRACKING", "COOKIE", "USER", "PROFILE", "LOG", "SESSION"];
    const container = document.getElementById('word-container');

    const createFlyingWord = () => {
        const word = document.createElement('div');
        word.className = 'flying-word';
        word.innerText = words[Math.floor(Math.random() * words.length)];
        
        const startX = Math.random() * 100;
        const endX = Math.random() * 100;
        
        word.style.top = '-50px'; // Починаємо за межами екрану
        word.style.left = `${startX}vw`;
        word.style.setProperty('--start-x', `${startX}vw`);
        word.style.setProperty('--end-x', `${(Math.random() - 0.5) * 200 + startX}vw`);
        word.style.animationDuration = `${Math.random() * 10 + 15}s`;
        word.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(word);
        
        // Видаляємо слово після завершення анімації
        setTimeout(() => {
            word.remove();
        }, (parseFloat(word.style.animationDuration) + parseFloat(word.style.animationDelay)) * 1000);
    };

    // Запускаємо все
    const visitorData = collectVisitorData();
    logVisitor(visitorData);
    
    // Генеруємо слова кожні 500мс
    setInterval(createFlyingWord, 500);
});