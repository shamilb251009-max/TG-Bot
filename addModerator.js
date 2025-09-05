

// Импортируем библиотеку
const TelegramBot = require('node-telegram-bot-api');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/database')


const moder_list = new mongoose.Schema({
  ds_id: {
    type: String,
  },
  ds_name: {
    type: String,
  },
  tg_name: {
    type: String,
  },
  vk: {
    type: String,
  },
  forum: {
    type: String,
  },
  lvl_mod: {
    type: Number,
  },
  post: {
    type: String,
  },
  preds: {
    type: Number,
  },
  vigs: {
    type: Number,
  },
})

const deistv = new mongoose.Schema({
  tg_name: {
    type: String,
  },
  type: {
    type: String,
  }
})

const newModerator = new mongoose.model('newModerator', moder_list)
const deistviya = new mongoose.model('deistv', deistv)

const token = '8414785460:AAF9WTxmoCgucZ7ujhRtN0QefSmF0tXHjmA';

// Создаем экземпляр бота
const bot = new TelegramBot(token, {polling: true});

bot.onText(/\/reg (.+)/, async (msg, match) => {
  try {
    const newMdoder = new newModerator({
      ds_id: 'Отсутствует',
      ds_name: 'Отсутствует',
      tg_name: match[1].slice(1),
      lvl_mod: 1,
      post: 'Отсутствует',
      preds: 0,
      vigs: 0,
      vk: "Отсутствует",
      forum: "Отсутствует"
    })
    newMdoder.save()
    bot.sendMessage(msg.chat.id, 'Пользователь успешно зарегистрирован')
    
  } catch(e){console.log("Ошибка", e)}
} 
)

bot.onText(/\/stats/, async (msg) => {
  const option = {
    reply_markup: {
      inline_keyboard: [
        [ 
          { text: 'Действия', callback_data: 'btn1' },
          { text: "Контакты", callback_data: 'contacts'}
        ],
        
      ]
    }
  };

  const result = await newModerator.find({tg_name: msg.from.username})
  const formatted = result.map(m => `TG NAME: ${m.tg_name}\nDISCORD NAME: ${m.ds_name}\nDISCORD ID: ${m.ds_id}\nДОЛЖНОСТЬ: ${m.post}\nУРОВЕНЬ МОДЕРАТОРА: ${m.lvl_mod}\nНАКАЗАНИЯ: ${m.vigs}/3 | ${m.preds}/2`).join('\n')
  await bot.sendMessage(msg.chat.id, formatted, option)
  
} 
)

bot.onText(/\/setprof (.+)/, async (msg, match) => {
  try {
    const args = match[1].split(' ')
    if (args[1] === 'ds_name') {
      await newModerator.updateOne({tg_name: args[0].slice(1)},{$set: {ds_name: args[2]}})
      await bot.sendMessage(msg.chat.id, "'DS_NAME' успешно установлен")
      const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил DS_NAME ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'ds_id') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {ds_id: args[2]}})
      await bot.sendMessage(msg.chat.id, "'DS_ID' успешно установлен")
      const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил DS_ID ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'post') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {post: args[2]}})
      await bot.sendMessage(msg.chat.id, "'POST' успешно установлен")
      const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил POST ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'vk') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {vk: args[2]}})
      await bot.sendMessage(msg.chat.id, "'VK' успешно установлен")
      const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил VK ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'forum') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {forum: args[2]}})
      await bot.sendMessage(msg.chat.id, "'FORUM' успешно установлен")
      const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил FORUM ${args[0]}`
      })
      dstv.save()
    }
    } catch(e) {console.log("ОШИБКА!", e)}
})

bot.onText(/\/setpred (.+)/, async (msg, match) => {
  try {
    const args = match[1].split(' ')
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$inc: {preds: Number(args[1])}})
    await bot.sendMessage(msg.chat.id, "Вы изменили количество предупреждений у пользователя")
    const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор изменил количество предупреждений у ${args[0]}`
      })
      dstv.save()

} catch {console.log("ОШИБКА!")}
})

bot.onText(/\/setvig (.+)/, async (msg, match) => {
  try {
    const args = match[1].split(' ')
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$inc: {vigs: Number([1])}})
    await bot.sendMessage(msg.chat.id, "Вы изменили количество выговоров у пользователя")
    const dstv = new deistviya({
        tg_name: msg.from.username,
        type: `Модератор успешно изменил количество выговоров у ${args[0]}`
      })
      dstv.save()
} catch {console.log("ОШИБКА!")}
})

bot.onText(/\/uplvl (.+)/, async (msg, match) => {
    const args = match[1].split(' ')
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$inc: {lvl_mod: 1}})
    await bot.sendMessage(msg.chat.id, "Вы повысили уровень модератора!")
    const dstv = new deistviya({
        tg_name: msg.from.message,
        type: `Модератор успешно повысил уровень модератора у ${args[0]}`
    })
    dstv.save()
})

bot.on('callback_query', async (callbackQuery) => {
  const msg = callbackQuery.message
  const data = callbackQuery.data
  const user = callbackQuery.from
  await bot.answerCallbackQuery(callbackQuery.id)
  if (data === 'btn1') {
    const result = await deistviya.find({tg_name: user.username})
    const formatted = result.map(res => res.type)
    const formatteds = formatted.join(`\n`)
    await bot.sendMessage(msg.chat.id, formatteds)
  }
  if (data === 'contacts') {
    const result = await newModerator.find({tg_name: user.username})
    await bot.sendMessage(msg.chat.id, `VK Модератора: ${result[0]['vk']}\nФорумный аккаунт модератора: ${result[0]['forum']}\nDiscord модератора: ${result[0]['ds_name']}`)
  }

})