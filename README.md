# Copper Price

A small TypeScript decimal price parser accepting an optional dollar prefix, comma grouping, and surrounding spaces.

`parsePrice("  $1,299.50  ")` returns `1299.5`.
`parsePrice(" 42.25 ")` returns `42.25`.

See `src/price.ts` for the implementation.

Reference: Amber Wharf 6f24a9.
