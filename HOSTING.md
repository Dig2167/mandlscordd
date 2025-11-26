# Бесплатные способы развертывания Glasscord

## 🚀 Бесплатные хостинги для Node.js приложений

### 1. **Render** (Рекомендуется)
- **Плюсы**: Легко настраивается, поддержка PostgreSQL, SSL, кастомные домены
- **Минусы**: После 750 часов в месяц - платно
- **Ссылка**: https://render.com

**Инструкция по развертыванию:**
1. Зарегистрируйтесь на Render
2. Создайте новое веб-сервис "New Web Service"
3. Подключите свой GitHub репозиторий
4. Выберите ветку и настройте:
   - Name: `glasscord`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `node server.js`
5. Разверните!

### 2. **Railway**
- **Плюсы**: Очень простой деплой, автоматическое развертывание с GitHub
- **Минусы**: 500 часов в месяц бесплатно
- **Ссылка**: https://railway.app

### 3. **Cyclic.sh**
- **Плюсы**: Специально для Node.js, очень простой
- **Минусы**: Ограниченные ресурсы
- **Ссылка**: https://cyclic.sh

### 4. **Fly.io**
- **Плюсы**: Хорошая производительность, глобальная сеть
- **Минусы**: Сложнее настройка
- **Ссылка**: https://fly.io

### 5. **Vercel** (для frontend + serverless functions)
- **Плюсы**: Отличная производительность, автоматические деплои
- **Минусы**: Нужно переписывать backend под serverless
- **Ссылка**: https://vercel.com

## 🗄️ Бесплатные базы данных

### 1. **Supabase** (Рекомендуется)
- **Плюсы**: PostgreSQL + Auth + Storage, отличная документация
- **Минусы**: Ограниченные ресурсы на бесплатном тарифе
- **Ссылка**: https://supabase.com

### 2. **Neon**
- **Плюсы**: Serverless PostgreSQL, отличная производительность
- **Минусы**: Нужно настраивать вручную
- **Ссылка**: https://neon.tech

### 3. **PlanetScale**
- **Плюсы**: MySQL, отличная масштабируемость
- **Минусы**: MySQL вместо SQLite
- **Ссылка**: https://planetscale.com

## 🔧 Настройка для облачного развертывания

### Обновление `server.js` для облачных сред:

```javascript
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Для использования с PostgreSQL (если используете Supabase)
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});
```

### Environment Variables для облачных сред:
```
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=production
DATABASE_URL=your-database-url (если используете облачную БД)
```

### Dockerfile для упрощенного деплоя:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

### `docker-compose.yml`:
```yaml
version: '3.8'
services:
  glasscord:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - JWT_SECRET=your-secret-key
    volumes:
      - ./uploads:/app/uploads
```

## 📱 Развертывание на Raspberry Pi (домашний сервер)

### Требования:
- Raspberry Pi 3/4 с Raspbian
- Node.js 18+
- Статический IP или DDNS

### Инструкция:
1. **Установка Node.js:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Клонирование проекта:**
```bash
git clone <ваш-репозиторий>
cd mandlscord
npm install
```

3. **Настройка автозапуска:**
```bash
sudo nano /etc/systemd/system/glasscord.service
```

Содержимое файла:
```ini
[Unit]
Description=Glasscord Discord Clone
After=network.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/mandlscord
ExecStart=/usr/bin/node server.js
Restart=always
Environment=NODE_ENV=production
Environment=JWT_SECRET=your-secret-key

[Install]
WantedBy=multi-user.target
```

4. **Запуск сервиса:**
```bash
sudo systemctl enable glasscord
sudo systemctl start glasscord
```

5. **Настройка портового проброса на роутере:**
   - Проброс порта 3000 на IP Raspberry Pi
   - Использовать DDNS для постоянного доступа

## 🔒 Безопасность

### HTTPS с Let's Encrypt:
```bash
sudo apt install certbot
sudo certbot certonly --standalone -d your-domain.com
```

### Nginx как reverse proxy:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📊 Мониторинг и логи

### PM2 для управления процессами:
```bash
npm install -g pm2
pm2 start server.js --name "glasscord"
pm2 startup
pm2 save
```

### Логи:
```bash
# Просмотр логов
pm2 logs glasscord

# Автоматическая перезагрузка при изменениях
pm2 start server.js --name "glasscord" --watch
```

## 🚨 Важные замечания

1. **JWT Secret**: Всегда используйте сложный секретный ключ в production
2. **База данных**: Для production используйте PostgreSQL/MySQL вместо SQLite
3. **Файловая система**: Убедитесь, что папка `uploads` доступна для записи
4. **Бэкапы**: Регулярно делайте бэкапы базы данных
5. **Обновления**: Следите за обновлениями зависимостей

## 💡 Альтернативные решения

### Для демонстрации:
- **Glitch**: https://glitch.com (мгновенный деплой, но ограничен)
- **Replit**: https://replit.com (удобно для демонстрации)
- **CodeSandbox**: https://codesandbox.io (для frontend)

### Для обучения:
- **Heroku**: https://heroku.com (раньше был полностью бесплатный)
- **Google Cloud Run**: https://cloud.google.com/run (бесплатный тариф)

Выбирайте подходящий вариант в зависимости от ваших потребностей: для постоянного использования - Render или Railway, для обучения - Replit, для домашнего сервера - Raspberry Pi!
