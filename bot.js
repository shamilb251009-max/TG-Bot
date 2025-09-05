const { Telegraf, Markup } = require("telegraf");
const mongoose = require('mongoose');
const { message } = require("telegraf/filters");

mongoose.connect('mongodb://localhost:27017/moders')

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

const bot = new Telegraf('token')

bot.command('reg', (ctx) => {
    const parts = ctx.message.text.split(' ').slice(1)
    const newMdoder = new newModerator({
      ds_id: 'Отсутствует',
      ds_name: 'Отсутствует',
      tg_name: parts[0].slice(1),
      lvl_mod: 1,
      post: 'Отсутствует',
      preds: 0,
      vigs: 0,
      vk: "Отсутствует",
      forum: "Отсутствует"
    })
    newMdoder.save()
    ctx.reply('Пользователь успешно зарегистрирован')
    
})

bot.command('stats', async (ctx) => {
    try {
        const result = await newModerator.find({tg_name: ctx.from.username})
        if (result.length === 0) {
            ctx.reply("Данные не найдены...")
        }
        const formatted = result.map(m => `TG NAME: ${m.tg_name}\nDISCORD NAME: ${m.ds_name}\nDISCORD ID: ${m.ds_id}\nДОЛЖНОСТЬ: ${m.post}\nУРОВЕНЬ МОДЕРАТОРА: ${m.lvl_mod}\nНАКАЗАНИЯ: ${m.vigs}/3 | ${m.preds}/2`).join('\n')
        ctx.reply(formatted, Markup.inlineKeyboard([
        Markup.button.callback('Действия', 'deistv'),
        Markup.button.callback('Контакты', 'contacts')
        ]));
    } catch{ctx.reply("Произошла ошибка. Повторите попытку")}
})

bot.command('setprof', async (ctx) => {
    const args = ctx.message.text.split(' ').slice(1)
    if (args[1] === 'ds_name') {
        await newModerator.updateOne({tg_name: args[0].slice(1)},{$set: {ds_name: args[2]}})
        await ctx.reply("'DS_NAME' успешно установлен")
        const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор успешно изменил DS_NAME ${args[0]}`
    })
      dstv.save()
    }
    if (args[1] === 'ds_id') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {ds_id: args[2]}})
      await ctx.reply("'DS_ID' успешно установлен")
      const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор успешно изменил DS_ID ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'post') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {post: args[2]}})
      await ctx.reply("'POST' успешно установлен")
      const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор успешно изменил POST ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'vk') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {vk: args[2]}})
      await ctx.reply("'VK' успешно установлен")
      const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор успешно изменил VK ${args[0]}`
      })
      dstv.save()
    }
    if (args[1] === 'forum') {
      await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {post: args[2]}})
      await ctx.reply("'FORUM' успешно установлен")
      const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор успешно изменил FORUM ${args[0]}`
      })
      dstv.save()
    }
    } 
)

bot.command('setpred', async (ctx) => {
    try {
    const args = ctx.message.text.split(' ').slice(1)
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$inc: {preds: Number(args[1])}})
    await ctx.reply("Вы изменили количество предупреждений у пользователя")
    const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор изменил количество предупреждений у ${args[0]}`
      })
      dstv.save()

} catch {console.log("ОШИБКА!")}
})

bot.command('setvig', async (ctx) => {
    try {
    const args = ctx.message.text.split(' ').slice(1)
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$inc: {vigs: Number(args[1])}})
    await ctx.reply("Вы изменили количество выговоров у пользователя")
    const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор изменил количество выговоров у ${args[0]}`
      })
      dstv.save()

} catch {console.log("ОШИБКА!")}
})

bot.command('setlvl', async (ctx) => {
    try {
    const args = ctx.message.text.split(' ').slice(1)
    await newModerator.updateOne({tg_name: args[0].slice(1)}, {$set: {lvl_mod: Number(args[1])}})
    await ctx.reply("Вы изменили уровень модератора!")
    const dstv = new deistviya({
        tg_name: ctx.from.username,
        type: `Модератор изменил уровень ${args[0]} на ${args[1]}`
      })
      dstv.save()

} catch {console.log("ОШИБКА!")}
})

bot.action('deistv', async (ctx) => {
  try {
    await ctx.answerCbQuery(); // ждем подтверждения Telegram
    const result = await deistviya.find({ tg_name: ctx.from.username });
    const formatted = result.map(r => r.type).join('\n') || 'Данные не найдены';
    await ctx.reply(formatted);
  } catch (error) {
    console.error('Ошибка в обработчике deistv:', error);
  }
});

bot.action('contacts', async (ctx) => {
  try {
    await ctx.answerCbQuery();
    const result = await newModerator.find({ tg_name: ctx.from.username });
    const formatted = result.map(r => 
      `Discord Name: ${r.ds_name}\nTelegram Name: ${r.tg_name}\nVK: ${r.vk}\nForum: ${r.forum}`
    ).join('\n') || 'Данные не найдены';
    await ctx.reply(formatted)
  } catch(error) {
        console.error('Ошибка в обработчике deistv:', error);
  }
})

bot.launch()
bbot
