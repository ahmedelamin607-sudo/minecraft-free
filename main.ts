/** ♛ GLITCH_KING: PURE_MC_ENGINE_v31.0 */

// [1] GENERATE WORLD
player.onChat("build", function () {
    player.say("🛠️ WORLD_GEN: STARTING...")
    blocks.fill(GRASS, pos(-10, -1, -10), pos(10, -1, 10), FillOperation.Replace)
    blocks.fill(DIRT, pos(-10, -2, -10), pos(10, -4, 10), FillOperation.Replace)
    player.teleport(pos(0, 0, 0))
})

// [2] ONE-BLOCK INFINITE SPAWNER
blocks.onBlockBroken(GRASS, function () {
    let mc_loot = [GRASS, DIRT, STONE, COAL_ORE, IRON_ORE, GOLD_ORE, DIAMOND_ORE, LOG_OAK]
    let pick = mc_loot[Math.randomRange(0, mc_loot.length - 1)]
    blocks.place(pick, pos(0, -1, 0))
    mobs.spawn(XP_ORB, pos(0, 0, 0))
})

// [3] SURVIVAL KIT
player.onChat("kit", function () {
    mobs.give(player.name(), IRON_PICKAXE, 1)
    mobs.give(player.name(), STEAK, 64)
})