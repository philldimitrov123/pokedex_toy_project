export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>()
    #interval: number;
    #reapIntervalId: NodeJS.Timeout | undefined

    stopReapLoop(){
        clearInterval(this.#reapIntervalId)
        this.#reapIntervalId = undefined
    }
    
    #reap(){
        for (const [key,value] of this.#cache){
            if (value.createdAt > this.#interval){
                this.#cache.delete(key)
            }
        }
    }

    constructor(interval: number){
        this.#interval = interval
        setInterval(() => {
            this.#reap()
        }, this.#interval)
    }
    

    add<T>(key: string, val: CacheEntry<T>): void{
        this.#cache.set(key, val)
    }

    get<T>(key: string): CacheEntry<T> | undefined{
        return this.#cache.get(key) as CacheEntry<T> | undefined;

    }

    
}

export type CacheEntry<T> = {
    createdAt: number,
    val: T
}