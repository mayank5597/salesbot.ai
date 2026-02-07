// declarations.d.ts

// Declare module augmentation for .mp4 files
declare module '*.mp4' {
    const src: string;
    export default src;
  }
  