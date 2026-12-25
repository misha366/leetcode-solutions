function latestTimeCatchTheBus(buses: number[], passengers: number[], capacity: number): number {
    buses.sort((a, b) => a - b);
    passengers.sort((a, b) => a - b);

    let passengerIndex = 0;
    let remaining = 0;

    for (const bus of buses) {
        remaining = capacity;

        while (remaining > 0 && passengerIndex < passengers.length && passengers[passengerIndex] <= bus) {
            passengerIndex++;
            remaining--;
        }
    }

    let time = remaining > 0 ? buses[buses.length - 1] : passengers[passengerIndex - 1];

    while (passengerIndex > 0 && passengers[passengerIndex - 1] === time) {
        time--;
        passengerIndex--;
    }

    return time;
};