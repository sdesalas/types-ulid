/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

/**
 * TypeScript type declarations for the `ulid` package.
 * Extracted for use in kbn-change-history.
 */

declare module 'ulid' {
  /** Pseudo-random number generator function (returns 0 <= n < 1). */
  export type PRNG = () => number;

  /** A ULID string (26 characters, Crockford base32). */
  export type ULID = string;

  /** Factory function that generates monotonically-increasing ULIDs. */
  export type ULIDFactory = (seedTime?: number) => ULID;

  /**
   * Create a ULID factory that generates monotonically-increasing ULIDs.
   * @param prng Optional PRNG to use
   * @returns A function that returns a new ULID string
   */
  export function monotonicFactory(prng?: PRNG): ULIDFactory;

  /**
   * Generate a ULID.
   * @param seedTime Optional time seed (ms)
   * @param prng Optional PRNG function
   * @returns A ULID string
   */
  export function ulid(seedTime?: number, prng?: PRNG): ULID;

  /**
   * Decode the timestamp from a ULID.
   * @param id The ULID string
   * @returns The decoded timestamp in milliseconds
   */
  export function decodeTime(id: ULID): number;

  /**
   * Check if a string is a valid ULID.
   * @param id The string to test
   * @returns True if valid
   */
  export function isValid(id: string): boolean;
}
