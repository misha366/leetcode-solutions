class Router {
    private memoryLimit: number;
    private packets: number[][];
    private head: number;
    private size: number;
    private packetKeys: Set<string>;
    private destinations: Map<number, { timestamps: number[]; head: number }>;

    constructor(memoryLimit: number) {
        this.memoryLimit = memoryLimit;
        this.packets = [];
        this.head = 0;
        this.size = 0;
        this.packetKeys = new Set();
        this.destinations = new Map();
    }

    addPacket(source: number, destination: number, timestamp: number): boolean {
        const key = `${source},${destination},${timestamp}`;
        if (this.packetKeys.has(key)) {
            return false;
        }

        if (this.size === this.memoryLimit) {
            this.forwardPacket();
        }

        const index = (this.head + this.size) % this.memoryLimit;
        this.packets[index] = [source, destination, timestamp];
        this.size++;
        this.packetKeys.add(key);

        let entry = this.destinations.get(destination);
        if (entry === undefined) {
            entry = { timestamps: [], head: 0 };
            this.destinations.set(destination, entry);
        }
        entry.timestamps.push(timestamp);

        return true;
    }

    forwardPacket(): number[] {
        if (this.size === 0) {
            return [];
        }

        const packet = this.packets[this.head];
        this.packets[this.head] = [];
        this.head = (this.head + 1) % this.memoryLimit;
        this.size--;

        const [source, destination, timestamp] = packet;
        this.packetKeys.delete(`${source},${destination},${timestamp}`);

        const entry = this.destinations.get(destination)!;
        entry.head++;
        if (entry.head === entry.timestamps.length) {
            this.destinations.delete(destination);
        } else if (entry.head >= entry.timestamps.length - entry.head) {
            entry.timestamps = entry.timestamps.slice(entry.head);
            entry.head = 0;
        }

        return packet;
    }

    getCount(destination: number, startTime: number, endTime: number): number {
        const entry = this.destinations.get(destination);
        if (entry === undefined) {
            return 0;
        }

        const start = this.lowerBound(entry.timestamps, entry.head, startTime);
        const end = this.lowerBound(entry.timestamps, entry.head, endTime + 1);

        return end - start;
    }

    private lowerBound(timestamps: number[], start: number, target: number): number {
        let left = start;
        let right = timestamps.length;

        while (left < right) {
            const middle = Math.floor((left + right) / 2);
            if (timestamps[middle] < target) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        return left;
    }
}

/**
 * Your Router object will be instantiated and called as such:
 * var obj = new Router(memoryLimit)
 * var param_1 = obj.addPacket(source,destination,timestamp)
 * var param_2 = obj.forwardPacket()
 * var param_3 = obj.getCount(destination,startTime,endTime)
 */