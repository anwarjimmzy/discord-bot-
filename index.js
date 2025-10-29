const { Client, GatewayIntentBits } = require("discord.js");
const { token, prefix } = require("./config/config.json");
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log("Bot is online!");
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isCommand()) return;

  const { commandName } = interaction;
  if (commandName === "ticket") {
    // Your ticket logic
  }
  if (commandName === "warn") {
    // Your warn logic
  }
  if (commandName === "kick") {
    // Your kick logic
  }
  if (commandName === "ban") {
    // Your ban logic
  }
  if (commandName === "application") {
    // Your application logic
  }
});

client.login(token);
