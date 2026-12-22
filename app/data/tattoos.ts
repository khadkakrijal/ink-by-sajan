export type TattooCategory = "Fine line" | "Lettering" | "Blackwork" | "Geometric" | "Custom art" | "Design process";

export type Tattoo = {
  id: string;
  title: string;
  category: TattooCategory;
  image: string;
  alt: string;
  featured?: boolean;
  position?: string;
};

export const categories: TattooCategory[] = [
  "Fine line", "Lettering", "Blackwork", "Geometric", "Custom art", "Design process",
];

export const tattoos: Tattoo[] = [
  { id: "mountain", title: "Mountain landscape", category: "Custom art", image: "/images/tattoos/mountain-back.jpeg", alt: "Mountain peaks and pine trees tattoo across the upper back", featured: true },
  { id: "floral", title: "Botanical linework", category: "Fine line", image: "/images/tattoos/floral-art.webp", alt: "Fine line figure with flowers and a butterfly", featured: true },
  { id: "butterfly", title: "Butterfly", category: "Blackwork", image: "/images/tattoos/butterfly.webp", alt: "Black butterfly tattoo on an arm", featured: true, position: "center 65%" },
  { id: "rise", title: "Rise up", category: "Custom art", image: "/images/tattoos/rise-up.jpeg", alt: "Winged figure with a crown and the words Rise up", position: "center 75%" },
  { id: "geometry", title: "Geometric armband", category: "Geometric", image: "/images/tattoos/geometric-armband.webp", alt: "Black band tattoo with triangular geometric shapes", featured: true },
  { id: "flame", title: "1999 flames", category: "Lettering", image: "/images/tattoos/flame-1999.jpeg", alt: "Outline flames above gothic 1999 lettering" },
  { id: "infinity", title: "Infinity design", category: "Custom art", image: "/images/tattoos/infinity-art.jpeg", alt: "Black infinity inspired tattoo on the inner forearm" },
  { id: "sagittarius", title: "Sagittarius script", category: "Fine line", image: "/images/tattoos/sagittarius.webp", alt: "Small cursive Sagittarius tattoo", position: "center 65%" },
  { id: "sanjay", title: "Personalised script", category: "Lettering", image: "/images/tattoos/sanjay.jpeg", alt: "Sanjay written in black script with a heart", position: "center 65%" },
  { id: "sarmila", title: "Name lettering", category: "Lettering", image: "/images/tattoos/sarmila.webp", alt: "Sarmila name tattoo with small hearts" },
  { id: "stencil", title: "Botanical stencil", category: "Design process", image: "/images/tattoos/floral-stencil.jpeg", alt: "Purple botanical transfer stencil before tattooing", position: "center 65%" },
];
