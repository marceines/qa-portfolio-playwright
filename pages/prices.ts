// "$29.99" -> 29.99
export const parsePrices = (texts: string[]) => texts.map((text) => Number(text.replace('$', '')))
