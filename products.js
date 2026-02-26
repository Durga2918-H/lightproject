// Product database from the catalogs - properly arranged in the room
const allProducts = [
    // Large Pendant Lights - Center of room (above coffee table)
    {
        id: 1,
        item_no: "MD8050-6COP",
        lamp: "LED",
        size: "L950MM X W160MM X H1500MM",
        finish: "BLACK + COPPER",
        material: "METAL + ACRYLIC",
        price: "30000",
        position: [0, 3.2, -2.0], // Center of room
        type: "pendant",
        color: "#b87333"
    },
    {
        id: 2,
        item_no: "MD8050-3COP",
        lamp: "LED",
        size: "D350MM X H1500MM",
        finish: "BLACK + COPPER",
        material: "METAL + ACRYLIC",
        price: "15000",
        position: [1.5, 3.0, -1.5], // Right side
        type: "pendant",
        color: "#b87333"
    },
    
    // Floor Lamps - Placed strategically around the room
    {
        id: 3,
        item_no: "7130-3",
        lamp: "3XE27",
        size: "D400MM X H1500MM",
        finish: "ANTIQUE BRASS + BLACK",
        material: "METAL + GLASS",
        price: "7000",
        position: [2.8, 0, -3.5], // Right side near window
        type: "floor",
        color: "#cd7f32"
    },
    {
        id: 4,
        item_no: "7131-3",
        lamp: "3XE27",
        size: "D400MM X H1500MM",
        finish: "ANTIQUE BRASS + BLACK",
        material: "METAL + GLASS",
        price: "7000",
        position: [-2.5, 0, -3.8], // Left side near dresser
        type: "floor",
        color: "#cd7f32"
    },
    
    // Tall Floor Lamps - Back corners
    {
        id: 10,
        item_no: "GEH-3",
        lamp: "3XE27",
        size: "D300MMXH1200MM",
        finish: "BLACK+GREY+WHITE",
        material: "METAL+WOOD",
        price: "4400",
        position: [3.2, 0, -5.5], // Back right corner
        type: "floor",
        color: "#8B4513"
    },
    {
        id: 11,
        item_no: "5950-3",
        lamp: "3XE27",
        size: "D320MMXH1500MM",
        finish: "ANTIQUE BRASS+ GOLD",
        material: "METAL+WOOD",
        price: "5600",
        position: [-3.2, 0, -5.2], // Back left corner
        type: "floor",
        color: "#DAA520"
    },
    
    // Modern Floor Lamps - Near furniture
    {
        id: 12,
        item_no: "FD1629-3BK",
        lamp: "LED",
        size: "D350MM X H1500MM",
        finish: "BLACK + GOLD",
        material: "METAL",
        price: "7600",
        position: [2.5, 0, -1.8], // Beside sofa
        type: "floor",
        color: "#000000"
    },
    {
        id: 13,
        item_no: "FD1629/3GY",
        lamp: "LED",
        size: "D350MM X H1500MM",
        finish: "GREY + BLACK +WHITE",
        material: "METAL",
        price: "8000",
        position: [-2.2, 0, -2.0], // Near lounge chair
        type: "floor",
        color: "#808080"
    },
    
    // Single Floor Lamps - Accent lighting
    {
        id: 14,
        item_no: "2016-3",
        lamp: "3XE27",
        size: "D350MM X H1800MM",
        finish: "BLACK",
        material: "METAL",
        price: "4600",
        position: [1.8, 0, -4.5], // Behind sofa
        type: "floor",
        color: "#000000"
    },
    {
        id: 17,
        item_no: "30563-A",
        lamp: "1XE27",
        size: "D340MM X H1500MM",
        finish: "BROWN + WHITE",
        material: "METAL",
        price: "6500",
        position: [-1.2, 0, -1.5], // Near coffee table
        type: "floor",
        color: "#A52A2A"
    },
    
    // Table Lamps - On surfaces
    {
        id: 25,
        item_no: "D6001-M",
        lamp: "1XE27",
        size: "D200MM X H1000MM",
        finish: "ANTIQUE BRASS",
        material: "METAL + GLASS",
        price: "7600",
        position: [2.0, 0.8, -2.2], // On side table
        type: "table",
        color: "#cd7f32"
    },
    {
        id: 5,
        item_no: "1750-1",
        lamp: "1XE27",
        size: "D390MM X H1400MM",
        finish: "ANTIQUE BRASS",
        material: "METAL + PLA",
        price: "2800",
        position: [-1.8, 0.7, -1.2], // On dresser
        type: "table",
        color: "#cd7f32"
    },
    
    // Wall Sconces
    {
        id: 27,
        item_no: "C003",
        lamp: "1XGU10",
        size: "W350MM X H1500MM",
        finish: "ANTIQUE BRASS",
        material: "METAL",
        price: "4200",
        position: [3.5, 1.8, -1.0], // Right wall
        type: "wall",
        color: "#cd7f32"
    },
    {
        id: 28,
        item_no: "C002",
        lamp: "1XGU10",
        size: "W350MM X H1500MM",
        finish: "ANTIQUE BRASS",
        material: "METAL",
        price: "4200",
        position: [-3.5, 1.8, -1.5], // Left wall
        type: "wall",
        color: "#cd7f32"
    },
    
    // Modern Design Lamps
    {
        id: 29,
        item_no: "LL7004-1",
        lamp: "1XE27",
        size: "D350MM X H1500MM",
        finish: "WHITE",
        material: "METAL",
        price: "3800",
        position: [1.0, 0, -0.8], // Reading corner
        type: "floor",
        color: "#FFFFFF"
    },
    {
        id: 21,
        item_no: "L03-1",
        lamp: "1XE27",
        size: "D250MM X H1500MM",
        finish: "BLACK + GOLD",
        material: "METAL",
        price: "4200",
        position: [-2.0, 0, -4.0], // Back area
        type: "floor",
        color: "#000000"
    },
    
    // Premium Marble Collection
    {
        id: 31,
        item_no: "2035-1",
        lamp: "LED 12W",
        size: "D100MM X FH220MM X H1200MM",
        finish: "ANTIQUE BRASS",
        material: "METAL + ONYX MARBLE",
        price: "10400",
        position: [0.5, 0, -5.0], // Center back
        type: "floor",
        color: "#cd7f32"
    },
    {
        id: 32,
        item_no: "2039-H",
        lamp: "1XE14",
        size: "D130MM X FH150MM X H1200MM",
        finish: "ANTIQUE BRASS",
        material: "METAL + ONYX MARBLE",
        price: "7800",
        position: [-0.5, 0, -4.8], // Center back left
        type: "floor",
        color: "#cd7f32"
    },
    
    // K11 Series - Modern Spotlights
    {
        id: 36,
        item_no: "K11-M",
        lamp: "1XGU10",
        size: "D140MM X H1500MM",
        finish: "ANTIQUE BRASS + BLACK",
        material: "METAL",
        price: "6400",
        position: [2.2, 1.6, -1.0], // Wall-mounted height
        type: "wall",
        color: "#808080"
    },
    
    // Brushed Brass Collection
    {
        id: 37,
        item_no: "C1216-1",
        lamp: "LED 12W",
        size: "D300MM X FH200MM X H1500MM",
        finish: "BRUSHED BRASS",
        material: "METAL + ACRYLIC",
        price: "7800",
        position: [3.0, 0, -2.5], // Near window
        type: "floor",
        color: "#B8860B"
    },
    
    // Wood Series - Natural Look
    {
        id: 41,
        item_no: "FY043",
        lamp: "LED",
        size: "D250 X H1500MM",
        finish: "BLACK",
        material: "METAL + ACRYLIC + WOOD",
        price: "6400",
        position: [-2.8, 0, -3.0], // Left side
        type: "floor",
        color: "#8B4513"
    },
    
    // Recessed Ceiling Lights (8 of them)
    ...Array.from({ length: 8 }, (_, i) => ({
        id: 100 + i,
        item_no: `DL-${i+1}`,
        lamp: "LED",
        size: "D150MM",
        finish: "WHITE",
        material: "ALUMINUM",
        price: "1200",
        position: [(-2.5 + (i % 4) * 1.8), 3.9, (-1.5 - Math.floor(i / 4) * 2.5)],
        type: "ceiling",
        color: "#FFFFFF"
    }))
];