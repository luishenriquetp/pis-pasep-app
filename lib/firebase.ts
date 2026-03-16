export async function trackScreen(name: string) {
    const analytics = (await import("@react-native-firebase/analytics")).default;
  
    analytics().logScreenView({
      screen_name: name,
      screen_class: name,
    });
  }