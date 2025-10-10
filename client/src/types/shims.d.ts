// Minimal shims to allow the project to type-check in environments
// where npm packages are not installed at lint time.

// Stub lucide-react so imports resolve during type checking.
declare module "lucide-react" {
  export const Heart: any;
  export const Cake: any;
  export const Gift: any;
  export const Star: any;
  export const AlertCircle: any;
  export const X: any;
  export const Check: any;
  export const ChevronRight: any;
  export const ChevronLeft: any;
  export const ChevronDown: any;
  export const ChevronUp: any;
  export const Circle: any;
  export const PanelLeft: any;
  export const Search: any;
  export const ArrowLeft: any;
  export const ArrowRight: any;
  export const GripVertical: any;
  export const Dot: any;
  export const MoreHorizontal: any;
  export const Quote: any;
  const _default: any;
  export default _default;
}

// Provide a permissive JSX namespace so JSX elements don't error
// if React type definitions are not available in this environment.
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}


