// ============================================
// EDIT THIS FILE TO CUSTOMIZE YOUR ROUTES AND BARS
// ============================================

export const routes = [
    {
        name: "Around La Seine",
        distance: "10 km",
        description: "Start at Pont Neuf, go east to Île Saint-Louis.\nCross to the Right Bank, head west past the Louvre and Tuileries.\nCross back at Pont de l'Alma, return along the Left Bank.\n\nMostly car-free. You'll see the Eiffel Tower on the way back.",
        coordinates: [
            // Start at Pont Neuf
            [48.8571, 2.3414],
            // East along Île de la Cité
            [48.8540, 2.3470],
            [48.8525, 2.3520],
            // Île Saint-Louis
            [48.8515, 2.3565],
            [48.8508, 2.3600],
            // Cross to Right Bank (Quai Henri IV)
            [48.8520, 2.3620],
            [48.8535, 2.3590],
            // West along Right Bank (Quai des Célestins, Quai de l'Hôtel de Ville)
            [48.8545, 2.3550],
            [48.8560, 2.3500],
            [48.8575, 2.3450],
            // Châtelet area
            [48.8585, 2.3420],
            // Along Louvre (Quai du Louvre)
            [48.8600, 2.3380],
            [48.8610, 2.3320],
            [48.8615, 2.3260],
            // Tuileries (Quai des Tuileries)
            [48.8625, 2.3200],
            [48.8635, 2.3150],
            // Place de la Concorde
            [48.8650, 2.3100],
            // Cours la Reine
            [48.8655, 2.3050],
            [48.8650, 2.3000],
            // Pont de l'Alma - cross to Left Bank
            [48.8640, 2.3010],
            [48.8620, 2.3020],
            // Left Bank heading east (Quai Branly, view of Eiffel Tower)
            [48.8590, 2.3030],
            [48.8575, 2.3080],
            // Les Invalides area
            [48.8585, 2.3130],
            [48.8595, 2.3180],
            // Musée d'Orsay
            [48.8600, 2.3250],
            [48.8590, 2.3300],
            // Quai Voltaire, Quai Malaquais
            [48.8580, 2.3350],
            [48.8575, 2.3390],
            // Back to Pont Neuf
            [48.8571, 2.3414],
        ]
    },
    {
        name: "Canal Saint-Martin and La Villette park",
        distance: "12 km",
        description: "Start near République, follow the canal north.\nPast the locks, the Bassin de la Villette, all the way to La Villette park.\nLoop around the Géode, come back on the other side.\n\nFlat and easy. Best on Sundays when it's car-free.",
        coordinates: [
            // Start near Place de la République
            [48.8675, 2.3637],
            // Head north on Quai de Jemmapes (west side of canal)
            [48.8690, 2.3650],
            [48.8710, 2.3660],
            [48.8730, 2.3665],
            // Passing Hôpital Saint-Louis area
            [48.8755, 2.3670],
            [48.8780, 2.3680],
            // Approaching Jaurès
            [48.8810, 2.3695],
            [48.8830, 2.3705],
            // Bassin de la Villette (Stalingrad area)
            [48.8845, 2.3685],
            [48.8860, 2.3730],
            // Along Canal de l'Ourcq
            [48.8880, 2.3780],
            [48.8895, 2.3830],
            // Entering Parc de la Villette
            [48.8920, 2.3880],
            [48.8940, 2.3910],
            // Géode and Cité des Sciences
            [48.8955, 2.3875],
            [48.8965, 2.3850],
            // North end of park
            [48.8970, 2.3820],
            // Loop back south on east side of canal
            [48.8960, 2.3800],
            [48.8940, 2.3850],
            [48.8920, 2.3870],
            // Return along Canal de l'Ourcq (east bank)
            [48.8895, 2.3820],
            [48.8875, 2.3770],
            // Bassin de la Villette (east side)
            [48.8855, 2.3720],
            [48.8840, 2.3700],
            // Return on Quai de Valmy (east side of Canal Saint-Martin)
            [48.8820, 2.3690],
            [48.8795, 2.3680],
            [48.8770, 2.3675],
            [48.8745, 2.3668],
            [48.8720, 2.3662],
            [48.8695, 2.3655],
            // Back to République
            [48.8675, 2.3637],
        ]
    },
];

export const bars = [
    {
        name: "Sur Mer",
        address: "1 Rue de Marseille, 75010 Paris",
        description: "Tiny place, very good seafood.\nTapas style, menu changes daily.\n\nIt fills up fast, book ahead!",
        image: "images/sur-mer.jpg"
    },
    {
        name: "Brasserie Dubillot",
        address: "222 Rue Saint-Denis, 75002 Paris",
        description: "Classic French brasserie I always recommend to people visiting Paris.\nGreat cocktails, typical dishes, surprisingly affordable.\n\nNo reservations, you may queue 10 minutes outside before getting a table.",
        image: "images/brasserie-dubillot.jpg"
    },
    {
        name: "Lucky Luciano",
        address: "1 Cour des Petites Écuries, 75010 Paris",
        description: "Lovely pizzeria in a beautiful almost-pedestrian street with bars all around.\nThe staff is sweet, the pizzas are great.\n\nThen go for a drink at Le Petit Luxembourg next door.",
        image: "images/lucky-luciano.webp"
    },
];
