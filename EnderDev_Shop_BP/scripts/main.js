import { world, system, ItemStack, EquipmentSlot } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

// ---------- Shop data ----------
const SHOP_ITEMS = [
  { id: "minecraft:diamond_sword", name: "Diamond Sword", cost: 10 },
  { id: "minecraft:diamond_chestplate", name: "Custom Guard Chestplate", cost: 20 },
  { id: "minecraft:diamond_leggings", name: "Custom Guard Leggings", cost: 15 },
  { id: "minecraft:diamond_boots", name: "Custom Guard Boots", cost: 12 },
  { id: "minecraft:diamond_helmet", name: "Custom Guard Helmet", cost: 10 },
  { id: "minecraft:golden_apple", name: "Golden Apple", cost: 5 },
  { id: "minecraft:ender_pearl", name: "Ender Pearl", cost: 3 },
];

// Player economy storage (emeralds as currency via score)
function getScore(player, objective = "coins") {
  try {
    const obj = world.scoreboard.getObjective(objective);
    if (!obj) return 0;
    return obj.getScore(player);
  } catch {
    return 0;
  }
}

function addScore(player, amount, objective = "coins") {
  let obj = world.scoreboard.getObjective(objective);
  if (!obj) obj = world.scoreboard.addObjective(objective, "Coins");
  try {
    obj.addScore(player, amount);
  } catch {
    // Some versions require a participant; fall back to setScore
    obj.setScore(player, amount);
  }
}

// ---------- Shop UI ----------
async function openShop(player) {
  const form = new ActionFormData();
  form.title("EnderDev Shop");
  const coins = getScore(player);
  form.body(`Your coins: ${coins}\n\nPick an item to buy:`);
  for (const item of SHOP_ITEMS) {
    form.button(`${item.name}\n${item.cost} coins`);
  }
  form.button("Sell 1 Emerald (+5 coins)");
  const res = await form.show(player);
  if (res.canceled) return;
  if (res.selection === SHOP_ITEMS.length) {
    // Sell emerald
    const inv = player.getComponent("minecraft:inventory").container;
    for (let i = 0; i < inv.size; i++) {
      const stack = inv.getItem(i);
      if (stack && stack.typeId === "minecraft:emerald") {
        if (stack.amount > 1) {
          stack.amount -= 1;
          inv.setItem(i, stack);
        } else {
          inv.setItem(i, undefined);
        }
        addScore(player, 5);
        player.sendMessage("+5 coins for 1 Emerald!");
        return;
      }
    }
    player.sendMessage("You have no Emeralds to sell.");
    return;
  }
  const item = SHOP_ITEMS[res.selection];
  if (item === undefined) return;
  if (getScore(player) < item.cost) {
    player.sendMessage(`Not enough coins! You need ${item.cost}, you have ${getScore(player)}.`);
    return;
  }
  addScore(player, -item.cost);
  const inv = player.getComponent("minecraft:inventory").container;
  inv.addItem(new ItemStack(item.id, 1));
  player.sendMessage(`Bought ${item.name} for ${item.cost} coins!`);
}

// ---------- Custom armor bot ----------
function spawnBot(player) {
  const loc = { x: player.location.x + 2, y: player.location.y, z: player.location.z + 2, dimension: player.dimension };
  const bot = player.dimension.spawnEntity("minecraft:zombie", loc);
  bot.nameTag = "Guard Bot";
  bot.addTag("enderdev_bot");

  // Equip custom armor set
  const equippable = bot.getComponent("minecraft:equippable");
  if (equippable) {
    equippable.setEquipment(EquipmentSlot.Head, new ItemStack("minecraft:diamond_helmet", 1));
    equippable.setEquipment(EquipmentSlot.Chest, new ItemStack("minecraft:diamond_chestplate", 1));
    equippable.setEquipment(EquipmentSlot.Legs, new ItemStack("minecraft:diamond_leggings", 1));
    equippable.setEquipment(EquipmentSlot.Feet, new ItemStack("minecraft:diamond_boots", 1));
    equippable.setEquipment(EquipmentSlot.Mainhand, new ItemStack("minecraft:diamond_sword", 1));
  }
  player.sendMessage("Guard Bot spawned with full custom diamond armor!");
}

// ---------- Commands ----------
world.afterEvents.chatSend.subscribe((ev) => {
  const msg = ev.message.trim().toLowerCase();
  const player = ev.sender;
  if (!msg.startsWith("!")) return;
  ev.sendToTargets = false; // hide the command from chat

  system.run(() => {
    if (msg === "!shop") {
      openShop(player);
    } else if (msg === "!lobby") {
      const spawn = world.getDefaultSpawnLocation();
      player.teleport({ x: spawn.x, y: spawn.y, z: spawn.z }, { dimension: player.dimension });
      player.sendMessage("Teleported to the lobby (world spawn).");
    } else if (msg === "!bot") {
      spawnBot(player);
    } else if (msg === "!coins") {
      player.sendMessage(`Coins: ${getScore(player)}`);
    } else if (msg === "!help") {
      player.sendMessage("Commands: !shop, !lobby, !bot, !coins, !help");
    }
  });
});

// Give starting coins to new players
world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn) return;
  const player = ev.player;
  system.run(() => {
    if (getScore(player) === 0) {
      addScore(player, 25);
    }
    player.sendMessage("Welcome! Type !help for commands, !shop to open the shop.");
  });
});
