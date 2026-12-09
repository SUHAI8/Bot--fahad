const http = require("http");
const { Client, GatewayIntentBits, ChannelType } = require("discord.js");

const BOT_TOKEN = process.env.BOT_TOKEN;
const ALERT_CHANNEL_ID = process.env.ALERT_CHANNEL_ID;
const YOUR_USER_ID = process.env.YOUR_USER_ID;
const PORT = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bot is running");
  })
  .listen(PORT, () => {
    console.log(`HTTP server listening on port ${PORT}`);
  });

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.channel.type !== ChannelType.DM) return;

  try {
    const alertChannel = await client.channels.fetch(ALERT_CHANNEL_ID);
    if (!alertChannel) return;

    const contentPreview =
      message.content && message.content.trim().length > 0
        ? message.content.slice(0, 500)
        : "[رسالة تحتوي على مرفق أو بدون نص ظاهر]";

    await alertChannel.send({
      content: `🔔 <@${YOUR_USER_ID}> **جاتك رسالة جديدة من ${message.author.tag}** (${message.author.id})\n> ${contentPreview}`,
    });
  } catch (err) {
    console.error("Failed to send DM alert:", err);
  }
});

client.login(BOT_TOKEN);
