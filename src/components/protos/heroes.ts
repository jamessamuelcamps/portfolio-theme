/**
 * Demos a case study can use as its hero, in place of `heroImage`: set
 * `heroDemo: "<key>"` in the case study's frontmatter. Register a demo here
 * by key, e.g.
 *
 *   import ExampleToggle from './ExampleToggle.astro';
 *   export const heroDemos = { 'example-toggle': ExampleToggle };
 */
export const heroDemos: Record<string, (props: Record<string, unknown>) => unknown> = {};
