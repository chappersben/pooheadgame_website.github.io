// ============================================================
// LAUNCH DAY: paste each store's link between the quotes, save, and push.
// Leave it as '' while that app isn't out yet.
//
// Filling these in switches the whole site over by itself:
//  - the App Store and Google Play buttons start working
//  - "Coming soon" changes to "Out now"
//  - pooheadgame.com/get/ sends iPhones to the App Store and Android phones to Google Play
// ============================================================

window.POOHEAD_STORES = {
  apple: '',   // e.g. 'https://apps.apple.com/app/id1234567890' (App Store Connect → App Information → Apple ID)
  google: ''   // will be 'https://play.google.com/store/apps/details?id=com.poohead.poohead'
};
