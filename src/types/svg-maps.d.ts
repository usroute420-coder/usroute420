declare module '@svg-maps/usa' {
  export interface SVGMapLocation {
    name: string;
    id: string;
    path: string;
  }

  export interface SVGMap {
    label: string;
    viewBox: string;
    locations: SVGMapLocation[];
  }

  const USA: SVGMap;
  export default USA;
}
