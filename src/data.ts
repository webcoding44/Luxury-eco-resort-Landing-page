const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const images = {
  hero: px(11669558, 2200),
  roomMain: px(28056984, 1100),
  spa: px(9281078, 800),
  forest: px(16436963, 700),
  valley: px(34636325, 700),
  villa: px(36676879, 700),
  dining: px(29149762, 1400),
  hiking: px(5456276, 700),
  yoga: px(4558326, 700),
  trails: px(36127927, 700),
  fire: px(12955985, 700),
  sunrise: px(34742289, 1400),
};

export const navLinks = ["Home", "Stay", "Dine", "Wellness", "Experiences", "Gallery"];

export const rooms = [
  { name: "Forest Room", price: 149, img: images.forest },
  { name: "Valley Suite", price: 229, img: images.valley },
  { name: "Elara Villa", price: 399, img: images.villa },
];

export const experiences = [
  { name: "Mountain Hiking", img: images.hiking },
  { name: "Yoga & Wellness", img: images.yoga },
  { name: "Nature Trails", img: images.trails },
  { name: "Fire & Stargazing", img: images.fire },
];
