module.exports = {
  data: {
    name: "application",
    description: "Apply for a role",
    options: [
      {
        type: "STRING",
        name: "position",
        description: "Position you are applying for",
        required: true,
      },
    ],
  },
  async execute(interaction) {
    const position = interaction.options.getString("position");
    const member = interaction.user;

    const category = interaction.guild.channels.cache.find(
      (c) => c.name === "Applications" && c.type === "GUILD_CATEGORY"
    );
    if (!category) {
      return interaction.reply("Applications category not found!");
    }

    const channel = await interaction.guild.channels.create(
      `application-${position}-${member.username}`,
      {
        type: "GUILD_TEXT",
        parent: category.id,
        permissionOverwrites: [
          {
            id: interaction.guild.id,
            deny: ["VIEW_CHANNEL"],
          },
          {
            id: member.id,
            allow: ["VIEW_CHANNEL"],
          },
        ],
      }
    );

    channel.send(
      `Hey ${member}, please fill out your application for the ${position} role.`
    );
    await interaction.reply(
      `Your application channel has been created: ${channel}`
    );
  },
};
