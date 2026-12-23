// Four small jobs per month for the homepage. Picked at build time, and the
// weekday publishing run rebuilds the site, so the month stays current.
const MONTHS: [string, string[]][] = [
  ['January', ['Wash the throw blankets while everyone is still using them.', 'Pack away the decorations before they become furniture.', 'Empty one kitchen drawer and put back only what you used in December.', 'Book something small for February, so there is something on the calendar.']],
  ['February', ['Buy tulips on a Tuesday, for no reason.', 'Flip the mattress, or rotate it if it only has one side.', 'Order Valentine\'s flowers a week early.', 'Move the reading chair closer to the window.']],
  ['March', ['Wash the windows on a cloudy day; sun dries them streaky.', 'Put the heaviest coats away, but keep one out.', 'Plant herbs on the sunniest sill.', 'Clear the hall table down to keys and one nice bowl.']],
  ['April', ['Swap the flannel sheets for cotton or linen.', 'Bring the outdoor chairs out and wipe them down.', 'Open every window for ten minutes in the morning.', 'Make the first salad that counts as dinner.']],
  ['May', ['Write the Mother\'s Day card before you buy the gift.', 'Move breakfast outside on the first warm weekend.', 'Give houseplants a bigger pot while they are growing.', 'Check the sunscreen dates before the first hot day.']],
  ['June', ['Freeze berries flat on a tray, then bag them.', 'Keep a picnic blanket in the car.', 'Make a big jar of iced coffee on Sunday night.', 'Cut a few garden flowers and put them by the bed.']],
  ['July', ['Keep a bowl of cold fruit at eye level in the fridge.', 'Wash the beach towels before the sand moves in.', 'Eat outside twice this week, even if it is just toast.', 'Close the blinds by ten on hot days.']],
  ['August', ['Make tomato toast while tomatoes taste like something.', 'Pack one good book for every trip, not three.', 'Clear the desk before the September rush.', 'Invite people over and order the pizza.']],
  ['September', ['Put a real lamp where the overhead light used to do the work.', 'Restock candles before the evenings get short.', 'Try one new soup and write down if it was good.', 'Air out the sweaters before you need one.']],
  ['October', ['Get the warm duvet out and hang it in the sun first.', 'Roast a tray of vegetables on Sunday and eat it all week.', 'Put a basket by the door for hats and gloves.', 'Take the long way home while the trees are good.']],
  ['November', ['Count the chairs before the holiday invitations go out.', 'Sharpen the kitchen knives before the big dinner.', 'Start a gift list on your phone now.', 'Freeze one meal for the busiest week in December.']],
  ['December', ['Swap to flannel sheets before the first hard frost.', 'Rinse boots after salted sidewalks; salt cracks leather.', 'Batch cook a soup for the freezer.', 'Check shipping cutoffs before you order gifts.']],
];
export function thisMonth(now = new Date()) {
  const [name, tips] = MONTHS[now.getUTCMonth()];
  return { name, tips };
}
