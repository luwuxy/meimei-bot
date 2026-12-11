const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("time")
    .setDescription("Shows the current time"),
  async execute(interaction) {
    const now = new Date();

    const nyTime = now.toLocaleString("en-US", {
      timeZone: "America/Chicago",
      dateStyle: "full",
      timeStyle: "short",
    });

    const phTime = now.toLocaleString("en-US", {
      timeZone: "Asia/Manila",
      dateStyle: "full",
      timeStyle: "short",
    });

    const euTime = now.toLocaleString("en-GB", {
      timeZone: "Europe/Madrid",
      dateStyle: "full",
      timeStyle: "short",
    });

    const timeEmbed = new EmbedBuilder()
      .setColor("#c7c7c7")
      .setTitle("Current Time")
      .addFields(
        {
          name: "celsi & yunie",
          value: phTime,
        },
        {
          name: "CatEater",
          value: nyTime,
        },
        {
          name: "Vozem & Kiwi",
          value: euTime,
        },
      );

    await interaction.reply({ embeds: [timeEmbed] });
  },
};
