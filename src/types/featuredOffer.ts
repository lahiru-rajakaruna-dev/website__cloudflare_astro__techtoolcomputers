/** One banner in the "Featured offers" section */
export type FeaturedOffer = {
  id: string;
  title: string;
  description: string;
  /** Where the banner's button goes */
  linkHref: string;
  /** Text on the banner's button, for example "Start a build" */
  linkLabel: string;
  /**
   * A short label shown in a bite at the banner's top left, for example "This week".
   * Leave it out and the banner gets a single bite.
   */
  badge?: string;
  /**
   * The banner picture, 3:1 shape. 1800 x 600 px looks sharp on phones and desktops.
   * Leave it out to show a banner made from the title and description instead.
   */
  imageUrl?: string;
  imageAlt?: string;
};
