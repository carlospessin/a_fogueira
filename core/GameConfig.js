export const GameConfig = {

    debug: true,

    startingResources: {
        wood: 0
    },

    fire: {
        woodCost: 4,
        duration: 180000, // 3 minutos
        stepDuration: 60000 // troca intensidade
    },

    wood: {
        cooldown: 3000,
        minCollect: 3,
        maxCollect: 10,
        noFindChance: 0.3,
        thornDamage: 5,
        thornChance: 0.35

    },

    rain: {
        interval: 600000, // 10 minutos
        duration: 60000
    },

    events: {
        stumbleChance: 0.3,
        stumbleDamage: 10
    },

    time: {
        dayDurationMs: 600000,
        updateIntervalMs: 1000
    },

    ui: {
        buttons: {
            rightOffset: 200,
            bottomOffset: 200,
            gap: 50,
            timerOffsetX: 90
        },

        inventory: {
            leftOffset: 200,
            bottomOffset: 200
        },

        status: {
            leftOffset: 200,
            topOffset: 100
        }
    },

    status: {
        health: {
            starting: 100,
            max: 100
        },

        hunger: {
            starting: 90,
            max: 100,
            decayAmount: 5,
            decayInterval: 60000,
            damageAmount: 10,
            damageInterval: 30000
        },

        thirst: {
            starting: 90,
            max: 100,
            decayAmount: 5,
            decayInterval: 60000,
            damageAmount: 10,
            damageInterval: 30000
        }
    },

    food: {
        starting: 0,
        searchCooldown: 3000,
        minFind: 1,
        maxFind: 3,
        hungerRestore: 20
    },

    water: {
        starting: 0,
        searchCooldown: 3000,
        minFind: 1,
        maxFind: 3,
        noFindChance: 0.3,
        thirstRestore: 10,
        dirtyDamage: 5
    },

    areaSearch: {
        cooldown: 3000,
        herbChance: 0.2,
        clothChance: 0.2,
        canChance: 0.2,
        herbHeal: 2
    },

    cold: {
        damageAmount: 20,
        damageInterval: 30000
    },
};
