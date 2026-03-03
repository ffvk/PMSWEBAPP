// import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

// export const selectedMenuLabelAtom = atom<string>("");
export const selectedMenuLabelAtom = atomWithStorage<string>('selectedMenuLabel', '');


