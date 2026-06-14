export type Colorway = {
  id: string
  name: string
  swatch: string // css color for the swatch dot
  image: string
}

export const colorways: Colorway[] = [
  {
    id: "white-red",
    name: "White / Red",
    swatch: "#e7e2d8",
    image: "/shoes/airmax-white-red.png",
  },
  {
    id: "red",
    name: "Crimson",
    swatch: "#d23b3b",
    image: "/shoes/airmax-white-red.png",
  },
  {
    id: "green",
    name: "Pine Green",
    swatch: "#2fa45a",
    image: "/shoes/airmax-green.png",
  },
  {
    id: "black",
    name: "Triple Black",
    swatch: "#111317",
    image: "/shoes/airmax-black.png",
  },
]

// Variants shown in the circular carousel on the right
export const variants: Colorway[] = [
  { id: "white-red", name: "White / Red", swatch: "#e7e2d8", image: "/shoes/airmax-white-red.png" },
  { id: "grey", name: "Cool Grey", swatch: "#9aa0a6", image: "/shoes/airmax-grey.png" },
  { id: "beige", name: "Sand", swatch: "#d8c4a3", image: "/shoes/airmax-beige.png" },
  { id: "blue", name: "Royal Blue", swatch: "#3b6fd2", image: "/shoes/airmax-blue.png" },
  { id: "green", name: "Pine Green", swatch: "#2fa45a", image: "/shoes/airmax-green.png" },
  { id: "black", name: "Triple Black", swatch: "#111317", image: "/shoes/airmax-black.png" },
]

export type AngleView = {
  id: string
  label: string
  image: string
  /** rotation applied to the hero image for this angle, in degrees */
  rotate: number
}

// Multi-angle views of the hero (White / Red) shoe.
export const angleViews: AngleView[] = [
  { id: "hero", label: "3/4 View", image: "/shoes/airmax-white-red.png", rotate: -18 },
  { id: "side", label: "Side", image: "/shoes/angles/wr-side.png", rotate: 0 },
  { id: "front", label: "Front", image: "/shoes/angles/wr-front.png", rotate: -6 },
  { id: "back", label: "Heel", image: "/shoes/angles/wr-back.png", rotate: 0 },
  { id: "top", label: "Top", image: "/shoes/angles/wr-top.png", rotate: 0 },
  { id: "sole", label: "Sole", image: "/shoes/angles/wr-sole.png", rotate: 0 },
]

export const sizes = [40, 41, 42, 43, 44, 45]

export const product = {
  brand: "QMC",
  tagline: "Quality Men's Clothing",
  name: "QMC Air Max 1",
  price: "13,500 XAF",
  location: "Premium Quality • Buea, Cameroon",
}
