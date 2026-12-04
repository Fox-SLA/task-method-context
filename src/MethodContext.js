import { EventEmitter } from './EventEmitter';

const handleClick = () => {
    obj.count += 1;
};

export const obj = {
    count: 0,
    subscribe() {
        EventEmitter.on('click', handleClick);
    },
    unsubscribe() {
        EventEmitter.off('click', handleClick);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },
    second() {
        // Здесь ничего писать не нужно.
    },
};
