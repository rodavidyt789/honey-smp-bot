
const mineflayer = require('mineflayer');

const username = process.env.MC_USERNAME;
const password = process.env.MC_PASSWORD;

if (!username || !password) {
  console.error('Lipsesc MC_USERNAME sau MC_PASSWORD!');
  process.exit(1);
}

const bot = mineflayer.createBot({
  host: process.env.MC_HOST || 'honeysmp.ro',
  port: Number(process.env.MC_PORT || 25565),
  username,
  auth: 'offline',
  version: '1.21.11'
});

let attemptedLogin = false;

bot.on('login', () => {
  console.log('Conectat la server!');
});

bot.on('message', (jsonMsg) => {
  const message = jsonMsg.toString();
  const msg = message.toLowerCase();

  console.log('[SERVER]', message);

  if (!attemptedLogin &&
      (msg.includes('login') || msg.includes('autentific'))) {
    attemptedLogin = true;
    bot.chat(`/login ${password}`);
  }

  if (msg.includes('successfully logged') ||
      msg.includes('te-ai conectat')) {
    setTimeout(() => {
      bot.chat('/warp afk');
      console.log('Comanda /warp afk trimisă!');
    }, 2000);
  }
});

bot.on('kicked', reason => console.log('Kick:', reason));
bot.on('error', err => console.log('Eroare:', err.message));
bot.on('end', () => console.log('Bot deconectat.'));
