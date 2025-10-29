module.exports = {
  data: {
    name: "warn",
    description: "Warn a user",
    options: [
      {
        type: "USER",
        name: "target",
        description: "User to warn",
        required: true,
      },
      {
        type: "STRING",
        name: "reason",
        description: "Reason for warning",
        required: true,
      },
    ],
  },
  async execute(interaction) {
    const target = interaction.options.getUser("target");
    const reason = interaction.options.getString("reason");
    const member = interaction.guild.members.cache.get(target.id);

    if (!member) {
      return interaction.reply("User not found in the server.");
    }

    if (member.roles.cache.some((role) => role.name === "Admin")) {
      return interaction.reply("You cannot warn an admin.");
    }

    await member.send(`You have been warned for: ${reason}`);
    await interaction.reply(`${target.tag} has been warned for: ${reason}`);
  },
};
