function averageWaitingTime(customers: number[][]): number {
    let finishTime = 0;
    let totalWaitingTime = 0;

    for (const [arrival, time] of customers) {
        finishTime = Math.max(finishTime, arrival) + time;
        totalWaitingTime += finishTime - arrival;
    }

    return totalWaitingTime / customers.length;
};