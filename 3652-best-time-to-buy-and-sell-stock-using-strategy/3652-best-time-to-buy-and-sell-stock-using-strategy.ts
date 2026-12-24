function maxProfit(prices: number[], strategy: number[], k: number): number {
    const half = k / 2;
    let profit = 0;
    let gain = 0;

    for (let i = 0; i < prices.length; i++) {
        profit += prices[i] * strategy[i];

        if (i < k) {
            gain -= prices[i] * strategy[i];
            if (i >= half) {
                gain += prices[i];
            }
        }
    }

    let bestGain = Math.max(0, gain);

    for (let i = k; i < prices.length; i++) {
        gain += prices[i - k] * strategy[i - k];
        gain -= prices[i] * strategy[i];
        gain -= prices[i - half];
        gain += prices[i];
        bestGain = Math.max(bestGain, gain);
    }

    return profit + bestGain;
};