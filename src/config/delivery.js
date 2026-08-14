// =========================================================
// I PANEL LLC — DELIVERY / SERVICE AREA CONFIGURATION
// This is the single place to update the supported local delivery area.
// ZIP codes below are DEMO PLACEHOLDERS ONLY (Portland, OR ZIP codes used
// for development). The business must confirm and replace this list with
// its official supported service-area ZIP codes before launch.
// =========================================================

export const deliveryConfig = {
  supportedState: "OR",
  supportedCity: "Portland",

  // DEMO DATA — replace with the business's confirmed service-area ZIP codes.
  supportedZipCodes: [
    "97201", "97202", "97203", "97204", "97205",
    "97206", "97209", "97210", "97211", "97212",
    "97213", "97214", "97215", "97216", "97217",
    "97218", "97219", "97220", "97221", "97222",
    "97227", "97230", "97231", "97232", "97233",
    "97236", "97239", "97266", "97267",
  ],

  messages: {
    valid: "Great — your address is within our local delivery area.",
    invalidZip:
      "Sorry, we currently only offer local delivery within our Portland, Oregon service area. Please enter a supported delivery address.",
    invalidState:
      "Sorry, we currently only offer local delivery within our Portland, Oregon service area. Please enter a supported delivery address.",
    incomplete: "Enter your full delivery address to check availability.",
  },
};

export default deliveryConfig;
