class EventBusClass {

    constructor() {
        this.events = {};
    }

    on(event, callback) {

        if (!this.events[event])
            this.events[event] = [];

        this.events[event].push(callback);

    }

    emit(event, data) {

        if (!this.events[event]) return;

        this.events[event].forEach(cb => cb(data));

    }

    off(event, callback) {

        if (!this.events[event]) return;

        this.events[event] =
            this.events[event].filter(cb => cb !== callback);

    }

    clear() {

        this.events = {};

    }

}

export const EventBus = new EventBusClass();
