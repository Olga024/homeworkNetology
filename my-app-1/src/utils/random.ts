export const getRandomBetween = (min: number, max: number): number => {
    return Number((Math.random() * (max - min) + min).toFixed(0));
}

export const getRandomItemFromArray = (arr: any[]) => {
  // Generate a random index within the array's bounds
  const randomIndex = Math.floor(Math.random() * arr.length);

  // Return the element at the random index
  return arr[randomIndex];
}

export const getRAndomVIN = () => {

    return`WDB1240821F32${getRandomBetween(2000, 9000)}`;
}