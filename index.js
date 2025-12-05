// index.js
const mineflayer = require('mineflayer')

const HOST = process.env.MC_HOST || 'localhost'
const PORT = parseInt(process.env.MC_PORT || '25565', 10)
const USERNAME = process.env.MC_USERNAME || 'AFK_Bot'
const VERSION = process.env.MC_VERSION || false // set if you need to pin

const options = {
  host: HOST,
  port: PORT,
  username: USERNAME
}
if (VERSION) options.version = VERSION

const bot = mineflayer.createBot(options)

bot.on('login', () => {
  console.log(`Logged in as ${bot.username} -> ${HOST}:${PORT}`)
})

bot.on('spawn', () => {
  console.log('Bot spawned — starting AFK routine')

  setInterval(() => {
    try {
      // small random rotation
      const yaw = bot.entity && bot.entity.yaw ? bot.entity.yaw : 0
      bot.look(yaw + (Math.random() - 0.5) * 0.4, bot.entity ? bot.entity.pitch : 0, true)

      // brief jump
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 400)
    } catch (err) {
      console.error('AFK action error:', err && err.stack ? err.stack : err)
    }
  }, 25000) // every 25s
})

bot.on('chat', (username, message) => {
  console.log(`<${username}> ${message}`)
})

bot.on('kicked', reason => {
  console.log('Kicked:', reason)
})

bot.on('error', err => {
  console.error('Bot error:', err)
})

bot.on('end', () => {
  console.log('Bot disconnected — process will remain stopped; Railway will show an error and you can redeploy/logs.')
})
