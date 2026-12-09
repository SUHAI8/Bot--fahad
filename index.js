const {
  Client,
  GatewayIntentBits,
  ChannelType,
  REST,
  Routes,
  SlashCommandBuilder,
} = require("discord.js");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const ALERT_CHANNEL_ID = process.env.ALERT_CHANNEL_ID;
const YOUR_USER_ID = process.env.YOUR_USER_ID;

const commands = [
  new SlashCommandBuilder()
    .setName("alert-info")
    .setDescription("عرض حالة البوت وروم التنبيهات المحدد"),
].map((cmd) => cmd.toJSON());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}`);

  if (BOT_TOKEN && CLIENT_ID) {
    const rest = new REST({ version: "10" }).setToken(BOT_TOKEN);
    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
    console.log("Slash commands registered.");
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "alert-info") {
    await interaction.reply({
      content: `الروم المحدد: <#${ALERT_CHANNEL_ID}> | المستهدف بالمنشن: <@${YOUR_USER_ID}>`,
      ephemeral: true,
    });
  }
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.channel.type !== ChannelType.DM) return;

  const channel = await client.channels.fetch(ALERT_CHANNEL_ID).catch(() => null);
  if (channel && channel.isTextBased()) {
    await channel.send(
      `🔔 <@${YOUR_USER_ID}> رد/رسالة جديدة من **${message.author.tag}**:\n> ${message.content || "[مرفق]"}`
    );
  }
});

client.login(BOT_TOKEN);
