player.onChat("boss", function () {
    player.say("�� DRAGON SPAWNED!")
    mobs.spawn(CHICKEN, pos(0, 10, 0))
})
// ♛ GLITCH_KING_CORE_V1 (STABLE_IMPORT)
player.onChat("fn", function () {
    player.say("�� 360-NOSCOPE!")
    mobs.spawn(CHICKEN, pos(5, 0, 5))
})
player.onChat("mc", function () {
    player.say("⛏️ DIAMOND! ��")
    blocks.place(DIAMOND_ORE, pos(0, -1, 0))
})
