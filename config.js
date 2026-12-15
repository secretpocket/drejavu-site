/* ============================================================
   BOOKING EMAIL
   Change this one line to the real booking address.
   It is the only place the address is set.
   ============================================================ */
window.BOOKING_EMAIL = "drejavu@live.com";

/* ============================================================
   STORE
   This is the only product list. One object per track.

   title        Track name, shown on the card.
   cover        Image path on this site, such as "/images/disco-portrait.jpg".
   priceLabel   Shown only when you set it, for example "$3". Leave "" to hide the price.
   description  Short line under the title. Leave "" to hide it.
   gumroadUrl   The product link: https://<your-name>.gumroad.com/l/<product>
                Leave "" until that product exists. The button then says
                "Coming soon" and cannot be clicked.

   A filled gumroadUrl uses Gumroad's overlay (https://gumroad.com/js/gumroad.js)
   so the buyer pays without leaving this site. If the overlay does not open,
   the link opens the Gumroad product page instead.
   ============================================================ */
window.STORE_ITEMS = [
  {
    title: "Take Me As I Am",
    cover: "/images/vertical-22.jpg",
    priceLabel: "",
    description: "A heartfelt love song about loving someone, flaws and all.",
    gumroadUrl: "",
  },
  {
    title: "Green",
    cover: "/images/disco-portrait.jpg",
    priceLabel: "",
    description: "Original track.",
    gumroadUrl: "",
  },
  {
    title: "Red",
    cover: "/images/disco-portrait.jpg",
    priceLabel: "",
    description: "Original track.",
    gumroadUrl: "",
  },
  {
    title: "Just a Real One",
    cover: "/images/disco-portrait.jpg",
    priceLabel: "",
    description: "Original track.",
    gumroadUrl: "",
  },
  {
    title: "Please Hold On! (God's Response) - GOD VIP",
    cover: "/images/disco-portrait.jpg",
    priceLabel: "",
    description: "Original track.",
    gumroadUrl: "",
  },
  {
    title: "paper crown king",
    cover: "/images/paper-crown-king.jpg",
    priceLabel: "",
    description: "Released December 13, 2026.",
    gumroadUrl: "",
  },
];
