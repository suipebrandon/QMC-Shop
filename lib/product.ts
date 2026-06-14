export type Colorway = {
  id: string
  name: string
  swatch: string // css color for the swatch dot
  image: string
  model: ModelId // which angle-set this colorway uses
}

export type ModelId = "wr" | "green" | "black" | "grey" | "beige" | "blue"

export const colorways: Colorway[] = [
  {
    id: "white-red",
    name: "White / Red",
    swatch: "#e7e2d8",
    image: "/shoes/airmax-white-red.png",
    model: "wr",
  },
  {
    id: "red",
    name: "Crimson",
    swatch: "#d23b3b",
    image: "/shoes/airmax-white-red.png",
    model: "wr",
  },
  {
    id: "green",
    name: "Pine Green",
    swatch: "#2fa45a",
    image: "/shoes/airmax-green.png",
    model: "green",
  },
  {
    id: "black",
    name: "Triple Black",
    swatch: "#111317",
    image: "/shoes/airmax-black.png",
    model: "black",
  },
]

// Variants shown in the circular carousel on the right
export const variants: Colorway[] = [
  { id: "white-red", name: "White / Red", swatch: "#e7e2d8", image: "/shoes/airmax-white-red.png", model: "wr" },
  { id: "grey", name: "Cool Grey", swatch: "#9aa0a6", image: "/shoes/airmax-grey.png", model: "grey" },
  { id: "beige", name: "Sand", swatch: "#d8c4a3", image: "/shoes/airmax-beige.png", model: "beige" },
  { id: "blue", name: "Royal Blue", swatch: "#3b6fd2", image: "/shoes/airmax-blue.png", model: "blue" },
  { id: "green", name: "Pine Green", swatch: "#2fa45a", image: "/shoes/airmax-green.png", model: "green" },
  { id: "black", name: "Triple Black", swatch: "#111317", image: "/shoes/airmax-black.png", model: "black" },
]

export type AngleView = {
  id: string
  label: string
  image: string
  /** rotation applied to the hero image for this angle, in degrees */
  rotate: number
}

// Each shoe model has its own set of multi-angle views. The first entry is the
// default 3/4 hero shot for that model.
export const angleViewsByModel: Record<ModelId, AngleView[]> = {
  wr: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-white-red.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/wr-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/wr-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/wr-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/wr-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/wr-sole.png", rotate: 0 },
  ],
  green: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-green.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/green-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/green-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/green-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/green-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/green-sole.png", rotate: 0 },
  ],
  black: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-black.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/black-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/black-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/black-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/black-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/black-sole.png", rotate: 0 },
  ],
  grey: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-grey.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/grey-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/grey-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/grey-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/grey-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/grey-sole.png", rotate: 0 },
  ],
  beige: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-beige.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/beige-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/beige-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/beige-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/beige-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/beige-sole.png", rotate: 0 },
  ],
  blue: [
    { id: "hero", label: "3/4 View", image: "/shoes/airmax-blue.png", rotate: -18 },
    { id: "side", label: "Side", image: "/shoes/angles/blue-side.png", rotate: 0 },
    { id: "front", label: "Front", image: "/shoes/angles/blue-front.png", rotate: -6 },
    { id: "back", label: "Heel", image: "/shoes/angles/blue-back.png", rotate: 0 },
    { id: "top", label: "Top", image: "/shoes/angles/blue-top.png", rotate: 0 },
    { id: "sole", label: "Sole", image: "/shoes/angles/blue-sole.png", rotate: 0 },
  ],
}

export const sizes = [40, 41, 42, 43, 44, 45]

export const product = {
  brand: "QMC",
  tagline: "Quality Men's Clothing",
  name: "QMC Air Max 1",
  price: "13,500 XAF",
  location: "Premium Quality • Buea, Cameroon",
}
