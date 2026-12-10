# EnderDev Shop & Lobby — Minecraft Bedrock Add-on

A Minecraft Bedrock Edition add-on that adds an in-game shop, a lobby teleport command and armor-wearing Guard Bots, all driven by chat commands and a graphical shop interface. Players earn coins by selling emeralds, spend them in the shop on weapons, armor and utility items, can teleport back to the lobby at any time, and can spawn Guard Bots equipped with a full custom diamond armor set and sword. It works on Windows, Android, iOS and any Bedrock platform that supports behavior packs, using the official Minecraft Script API.

## Install

1. Open the provided `.mcaddon` file (double-click on Windows, tap to open on mobile). Minecraft imports the behavior pack and the resource pack automatically.
2. Create a new world or edit an existing one.
3. In the world settings, activate the **EnderDev Shop & Lobby BP** behavior pack and the **EnderDev Shop & Lobby RP** resource pack.
4. Enable the **Beta APIs** experiment toggle if prompted.
5. Start the world.

## Use

Type these commands in chat:

1. `!shop` — opens the shop menu. Shows your coin balance and a list of items to buy, plus a button to sell 1 Emerald for 5 coins.
2. `!lobby` — teleports you to the world spawn (the lobby).
3. `!bot` — spawns a Guard Bot next to you, wearing a full diamond armor set and holding a diamond sword.
4. `!coins` — displays your current coin balance.
5. `!help` — lists all available commands.

Economy notes: coins are stored in the `coins` scoreboard. New players automatically receive 25 starting coins. Shop purchases are checked against your balance and deducted automatically.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/eb36c824-f892-46c8-a065-7d3294f4cca3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=eb36c824-f892-46c8-a065-7d3294f4cca3
