import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";
import type { CacheEntry } from "./pokecache.js";

const date = Date.now()

describe.each([
  {
    input1:"https://pokeapi.co/api/v2/location-area", input2: {createdAt: date, val: "test get/add"}
    ,input3: 5000,  expected: {createdAt: date, val: "test get/add"}
  },
  {
    input1:"https://pokeapi.co/api/v2/ability" , input2: {createdAt: date, val: "test undefined"}, 
    input3: 5000,expected: undefined,
  },
  {
    input1: "https://pokeapi.co/api/v2/location-area", input2: {createdAt: date, val: "test update"},
    input3: 5000, expected: {createdAt: date, val: "test update"}
  },
  {
    input1: "https://pokeapi.co/api/v2/location-area", input2: {createdAt: date, val: "test new"},
    input3: 5000, expected: {createdAt: date, val: "test new"}
  },
  {
    input1: "https://pokeapi.co/api/v2/location-area", input2: {createdAt: date, val: "test old"},
    input3: 5000, expected: undefined
  },
  
])("adds a key and value and gets the same key to see if it returns the inputted value", ({ input1, input2, expected }) => {
  test(`Expected: ${expected}`, async() => {
    const cache = new Cache(5000)
    let actual: CacheEntry<unknown> | undefined
    if (input2.val === "test get/add"){
      cache.add(input1,input2)
      const newVal = cache.get(input1)
      actual = newVal
    }

    if (input2.val === "test undefined"){
      const newVal = cache.get(input1)
      actual = newVal
    }

    if (input2.val === "test update"){
      cache.add(input1,{createdAt: Date.now(), val: "test"})
      cache.add(input1,input2)
      actual = cache.get(input1)
    }

    if (input2.val === "test new"){
        cache.add(input1,input2)
        actual = cache.get(input1)
        cache.stopReapLoop()
    }

    if (input2.val === "test old"){
      cache.add(input1,input2)
      const p = new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve(cache.get(input1))
          cache.stopReapLoop()
        },6000)
      })
      await p.then((value) => {
        actual = value as undefined
      })

      
    }
    
    
    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(actual).toStrictEqual(expected)
  }, 7000);
});

