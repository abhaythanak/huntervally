// Override the default Next.js PNG module type so that imported PNG files
// are treated as plain URL strings rather than StaticImageData objects.
// This is required for the Figma-exported HomepageRevised component which
// uses <img src={importedPng}> directly (expecting a string), without using
// the Next.js <Image> component.
declare module "*.png" {
  const content: string;
  export default content;
}
