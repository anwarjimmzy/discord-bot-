module.exports = {
  data: {
    name: "ban",
    description: "Ban a user",
    options: [
      {
        type: "USER",
        name: "target",
        description: "User to ban",
        required: true,
      },
      {
        type: "STRING",
        name: "reason",
        description: "Reason for banning",
        required: false,
      },
    ],
  },
  async execute(interaction) {
    const target = interaction.options.getUser("target");
    const reason =
      interaction.options.getString("reason") || "No reason provided";
    const member = interaction.guild.members.cache.get(target.id);

    if (!member) {
      return interaction.reply("User not found in the server.");
    }

    if (member.roles.cache.some((role) => role.name === "Admin")) {
      return interaction.reply("You cannot ban an admin.");
    }

    await member.ban({ reason });
    await interaction.reply(`${target.tag} has been banned for: ${reason}`);
  },
};
