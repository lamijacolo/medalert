import { formatMonth } from '../utils/format.js';

const BOX_COLORS = ['bg-berry', 'bg-teal', 'bg-lilac', 'bg-plum-light', 'bg-amber'];
const BOX_HEIGHTS = ['h-32', 'h-26', 'h-29'];

/** Liquids are drawn as an amber bottle and everything else as a coloured box. */
const isBottle = (name) => /syrup|drops|spray|solution/i.test(name);

/** The id decides the colour and height, so a medicine always looks the same. */
export default function Package({ medicine }) {
  const { id, name, expiryDate } = medicine;
  const label = (
    <span className="flex h-[4.6rem] w-full flex-col justify-between bg-white px-2 py-1.5 text-ink">
      <span className="line-clamp-2 text-sm leading-tight font-semibold wrap-anywhere">{name}</span>
      <span className="text-xs">{formatMonth(expiryDate)}</span>
    </span>
  );

  if (isBottle(name)) {
    return (
      <span className="flex w-full flex-col items-center">
        <span className="h-4 w-10 rounded-t-sm bg-ink" />
        <span className="flex h-28 w-full flex-col justify-end rounded-t-3xl rounded-b-md bg-[#b5651d] pb-3">{label}</span>
      </span>
    );
  }
  return (
    <span className={`flex w-full flex-col justify-end rounded-xs pb-2.5 ${BOX_HEIGHTS[id % 3]} ${BOX_COLORS[id % 5]}`}>
      {label}
    </span>
  );
}
