global.notHardmode(() => {
    BlockEvents.rightClicked('minecraft:grass_block', (event) => {
        if (event.player.isCrouching() && event.player.getMainHandItem() === null) {
            if (Math.random() < 0.75) {
                event.block.popItemFromFace(Item.of('exdeorum:stone_pebble'), 'up');
            }
            if (Math.random() < 0.5) {
                event.block.popItemFromFace(Item.of('exdeorum:andesite_pebble'), 'up');
            }
            if (Math.random() < 0.5) {
                event.block.popItemFromFace(Item.of('exdeorum:granite_pebble'), 'up');
            }
            if (Math.random() < 0.5) {
                event.block.popItemFromFace(Item.of('exdeorum:diorite_pebble'), 'up');
            }
        }
    });
});
