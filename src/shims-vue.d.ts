declare module "*.vue" {
  import { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare global {
  interface Window {
    toggleTheme: (theme?: string) => void;
  }
}

// declare global {
//   interface Window {
//     toggleTheme: () => void;
//   }
// }
