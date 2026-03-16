// typings/expo-router-unstable-native-tabs.d.ts
import { ComponentType, ReactNode } from "react";

declare module "expo-router/unstable-native-tabs" {
  type TabScreenProps = {
    name: string;
    children?: ReactNode;
  };

  const Tabs: ComponentType<any> & {
    Screen: ComponentType<TabScreenProps>;
  };

  export { Tabs };
  export default Tabs;
}