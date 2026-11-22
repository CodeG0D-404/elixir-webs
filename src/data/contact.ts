export interface ContactPhoneNumber {
  number: string;
  formatted: string;
  tel: string;
  label?: string;
}

export const PHONE_NUMBERS: ContactPhoneNumber[] = [
  {
    number: "8820790801",
    formatted: "+91 88207 90801",
    tel: "tel:+918820790801",
    label: "Line 1",
  },
  {
    number: "9304384685",
    formatted: "+91 93043 84685",
    tel: "tel:+919304384685",
    label: "Line 2",
  },
  {
    number: "8509074985",
    formatted: "+91 85090 74985",
    tel: "tel:+918509074985",
    label: "Line 3",
  },
];

export const CONTACT_EMAIL = "hello@elixirwebs.com";
export const LOCATION_STRING = "India · Working Worldwide";
