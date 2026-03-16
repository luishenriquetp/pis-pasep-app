import { BannerAd, BannerAdSize } from "react-native-google-mobile-ads";

export default function AdBanner() {
  return (
    <BannerAd
      unitId="ca-app-pub-xxxxxxxx/xxxxxxxx"
      size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
    />
  );
}