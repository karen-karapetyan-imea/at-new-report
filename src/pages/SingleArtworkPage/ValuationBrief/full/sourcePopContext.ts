/** The source card's context: open(anchor, card) from any citation marker. */
import { createContext, useContext } from 'react';

export type Card = { link?: string; meta?: string; title: string; n: number };

export const PopContext = createContext<(anchor: HTMLElement, card: Card) => void>(() => {});

export const useSourcePop = () => useContext(PopContext);
