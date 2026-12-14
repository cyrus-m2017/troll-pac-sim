// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`1000100002020202020202020202020202020202040404040404040404040404040404040303030303030303030303030303030301010101010101010101010101010101050508050505050505050705050506050606060605050606060605050605060505050506050506050505050505050605070505060506060505050505050505050505050605060505050505050605060506050506050505050605050506050705060506060505050506060506050506050605060505050605050506060505050506050605050505050505050605050605060706060606060505050506050506050605050505050505050505060506060506050505060505060606060605070505`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
. . . . . . . . . . . . . . 2 . 
2 2 2 2 . . 2 2 2 2 . . 2 . . . 
. . . 2 . . 2 . . . . . . . 2 . 
. . . . . 2 2 . . . . . . . . . 
. . . 2 . 2 . . . . . . 2 . 2 . 
2 . . 2 . . . . 2 . . . 2 . 2 . 
2 . 2 2 . . . . 2 2 . 2 . . 2 . 
2 . 2 . . . 2 . . . 2 2 . . . . 
2 . 2 . . . . . . . . 2 . . 2 . 
2 . 2 2 . 2 2 . . . . 2 . . 2 . 
2 . . . . . . . . . . . . 2 2 . 
2 . . . 2 . . 2 2 2 2 2 . . . . 
`, [myTiles.transparency16,sprites.builtin.brick,sprites.builtin.crowd7,sprites.builtin.crowd5,sprites.builtin.crowd4,sprites.skillmap.islandTile4,sprites.builtin.forestTiles12,myTiles.tile1,myTiles.tile2], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
