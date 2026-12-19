export type Bi = { en: string; ar: string };

export type Landmark = {
  id: string;
  photo: string;
  name: Bi;
  country: Bi;
  flag: string;
  year: string;
  short: Bi;
  story: Bi;
};

export type Place = { id: string; photo: string; name: Bi; country: Bi; note: Bi; cat: Bi };

export type Culture = { id: string; photo: string; name: Bi; where: Bi; line: Bi; body: Bi };

export type Story = { id: string; photo: string; title: Bi; country: Bi; minutes: number; excerpt: Bi; body: Bi };

export type Region = {
  id: string;
  photo: string;
  name: Bi;
  countries: Bi;
  title: Bi;
  body: Bi;
  palette: string[];
  spots: Bi[];
};

export type Country = {
  code: string;
  geoName: string;
  name: Bi;
  capital: Bi;
  flag: string;
  photo: string;
  landmark: Bi;
  blurb: Bi;
};
