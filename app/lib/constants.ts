// Business constants — update these when final details are confirmed

export const FRESHA_URL =
  "https://www.fresha.com/lvp/carlton-barbers-elgin-street-carlton-zny6Yn";

export const PHONE = "+61 426 837 859";
export const PHONE_HREF = "tel:+61426837859";
export const EMAIL = "carlton.barbers@yahoo.com";
export const ADDRESS = "5/114 Elgin St, Carlton VIC 3053";
export const MAPS_URL =
  "https://maps.google.com/?q=5%2F114+Elgin+St+Carlton+VIC+3053";
export const INSTAGRAM_URL = "https://www.instagram.com/carlton_barbers";
export const FACEBOOK_URL = "https://www.facebook.com/carlton.barbers";

/**
 * Gallery images.
 * To use real photos from Instagram:
 *   1. Save images to /public/gallery/ (e.g. photo-1.jpg, photo-2.jpg …)
 *   2. Replace the picsum `src` values below with "/gallery/photo-1.jpg" etc.
 * The `alt` and `aspect` fields stay the same.
 */
export const GALLERY_IMAGES = [
  {
    src: "/gallery/photo-1.jpg",
    alt: "Haircut by Carlton Barbers",
    aspect: "wide" as const,
  },
  {
    src: "https://picsum.photos/seed/cbsq1/500/500",
    alt: "Fade finish",
    aspect: "square" as const,
  },
  {
    src: "https://picsum.photos/seed/cbsq2/600/400",
    alt: "Clean taper",
    aspect: "landscape" as const,
  },
  {
    src: "https://picsum.photos/seed/cbsq3/600/400",
    alt: "Beard trim",
    aspect: "landscape" as const,
  },
  {
    src: "https://picsum.photos/seed/cbsq4/600/400",
    alt: "Hot towel finish",
    aspect: "landscape" as const,
  },
];
