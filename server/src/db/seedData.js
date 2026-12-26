export const categoryData = [
  { name: 'Storage', description: 'Where and how to keep medicines at home.' },
  { name: 'Expiry dates', description: 'What the date on the package means.' },
  { name: 'Disposal', description: 'What to do with medicines you no longer need.' },
  { name: 'General safety', description: 'Everyday habits that protect your household.' },
];

export const medicineData = [
  { name: 'Paracetamol 500 mg', category: 'Pain relief', expiresIn: 12, quantity: 14, storageNotes: 'Keep dry, below 25 °C.', userNotes: null },
  { name: 'Ibuprofen 400 mg', category: 'Pain relief', expiresIn: 210, quantity: 20, storageNotes: null, userNotes: 'Second box is in the travel bag.' },
  { name: 'Cough syrup', category: 'Cold and flu', expiresIn: -45, quantity: 1, storageNotes: null, userNotes: 'Opened last winter.' },
  { name: 'Nasal spray', category: 'Cold and flu', expiresIn: 28, quantity: 1, storageNotes: null, userNotes: null },
  { name: 'Allergy tablets', category: 'Allergy', expiresIn: 95, quantity: 10, storageNotes: null, userNotes: null },
  { name: 'Eye drops', category: 'Eye care', expiresIn: -8, quantity: 1, storageNotes: 'Check the leaflet for the time after opening.', userNotes: null },
  { name: 'Vitamin D', category: 'Supplements', expiresIn: 330, quantity: 60, storageNotes: null, userNotes: null },
  { name: 'Antiseptic solution', category: 'First aid', expiresIn: 155, quantity: 1, storageNotes: 'Keep the bottle closed.', userNotes: null },
  { name: 'Rehydration salts', category: 'First aid', expiresIn: 520, quantity: 6, storageNotes: null, userNotes: null },
];

// Article text is our own summary of the linked source.
// Formatting: a blank line starts a new block, "## " is a heading, "- " is a list item.
export const articleData = [
  {
    category: 'Storage',
    title: 'Why the bathroom cabinet is a bad place for medicines',
    summary: 'Heat and humidity can damage medicines. A dry drawer is usually a better choice.',
    sourceName: 'MedlinePlus, Storing your medicines',
    sourceUrl: 'https://medlineplus.gov/ency/patientinstructions/000534.htm',
    published: true,
    content: `Many people keep medicines in the bathroom. Showers and sinks make that room warm and humid, and both conditions can damage a medicine.

## Better places

- A dresser drawer.
- A kitchen cabinet that is far from the stove, the sink and hot appliances.
- Any cool, dry place that children cannot reach or see.

## Good habits

- Keep each medicine in its original container.
- Do not leave medicines in a car, where it can get very hot or very cold.
- Ask your pharmacist if a medicine has special storage rules, for example if it belongs in the fridge.

## When something looks wrong

Do not use a medicine that has changed its colour, texture or smell, even if the expiry date has not passed. Ask a pharmacist about it.`,
  },
  {
    category: 'Expiry dates',
    title: 'What the expiry date tells you',
    summary: 'After the printed date, nobody guarantees that a medicine is safe or that it works.',
    sourceName: 'U.S. Food and Drug Administration (FDA)',
    sourceUrl: 'https://www.fda.gov/drugs/safe-disposal-medicines/dont-be-tempted-use-expired-medicines',
    published: true,
    content: `The expiry date is printed on the label, the bottle or the box. It often follows the letters EXP.

## Why it matters

A medicine can change over time. It can become weaker, or its chemical composition can change. After the expiry date there is no guarantee that it is safe and effective. The FDA advises people not to use expired medicines.

## If only a month and a year are printed

Read the leaflet or ask your pharmacist which day to use. In MedAlert you need to enter a full date.

## What MedAlert does with the date

MedAlert compares the date you entered with today's date and shows a status. The status helps you organise your records. It does not tell you whether a medicine is safe to take. For that question, talk to a pharmacist or a doctor.`,
  },
  {
    category: 'Disposal',
    title: 'How to dispose of medicines you no longer need',
    summary: 'Returning them is the best option. If that is not possible, a few steps make the bin safer.',
    sourceName: 'U.S. Food and Drug Administration (FDA)',
    sourceUrl: 'https://www.fda.gov/drugs/disposal-unused-medicines-what-you-should-know/drug-disposal-dispose-non-flush-list-medicine-trash',
    published: true,
    content: `## First choice: return them

Ask a pharmacy if it takes back old medicines. Read the leaflet too, because some medicines have their own disposal instructions. Follow those first.

## If you cannot return them

The FDA describes these steps for most medicines when no return option is available:

- Take the medicine out of its original container.
- Mix it with something unpleasant, such as used coffee grounds, dirt or cat litter. Do not crush tablets or capsules.
- Put the mixture in a sealed bag or container.
- Put the sealed bag in the household bin.
- Remove your personal details from the empty package before you throw it away or recycle it.

## Do not flush them

Do not pour medicines into the sink or toilet unless the instructions for that medicine tell you to.

## Ask about local rules

These steps come from the United States. Rules in your country can be different, and some medicines need special handling. A pharmacist can tell you what applies to yours.`,
  },
  {
    category: 'Disposal',
    title: 'Returning old medicines in Bosnia and Herzegovina',
    summary: 'Pharmacies are not required to accept them, so it is worth calling before you go.',
    sourceName: 'InfoRadar / Tačno.net, February 2024',
    sourceUrl: 'https://inforadar.ba/?p=33327',
    published: true,
    content: `Journalists looked into this question in 2024. They found that household medical waste is not regulated by law in Bosnia and Herzegovina, and that most of it ends up with ordinary rubbish.

## What to expect at a pharmacy

- Pharmacies are not legally required to take old medicines from citizens.
- Practice differs, even between pharmacies of the same chain.
- Some pharmacies collect them regularly, some send you to the pharmacy that sold the medicine, and some refuse.

## What you can do

- Call the pharmacy first and ask if it accepts old medicines.
- If the first one refuses, try another.
- Buy only what you need, so that less is left over.

The situation may have changed since the article was published, so check with your local pharmacy.`,
  },
  {
    category: 'Disposal',
    title: 'Why unused medicines are an environmental problem',
    summary: 'Medicines in drains and landfills can reach rivers and soil.',
    sourceName: 'OECD (2022), Management of Pharmaceutical Household Waste',
    sourceUrl: 'https://www.oecd.org/en/publications/management-of-pharmaceutical-household-waste_3854026c-en/full-report.html',
    published: true,
    content: `Medicines stay unused for ordinary reasons. People recover early, their therapy changes, or they buy more than they need. Estimates of how much household medicine becomes waste range from 3% to 50%.

## Three kinds of harm

- Environment: medicines that are flushed can enter rivers and lakes, and landfills can leak them too.
- Health: somebody can find medicines in a bin and be poisoned or misuse them.
- Money: a medicine that nobody uses is wasted healthcare spending.

## Prevention comes first

The easiest waste to manage is the waste that never appears. Check what you already have at home before you buy more.`,
  },
  {
    category: 'General safety',
    title: 'Keep medicines out of reach and out of sight of children',
    summary: 'Put medicines away after every use, including vitamins and gummies.',
    sourceName: 'U.S. Centers for Disease Control and Prevention (CDC)',
    sourceUrl: 'https://www.cdc.gov/medication-safety/protect/index.html',
    published: true,
    content: `Many medicines look like sweets to a small child. The CDC reports that about 100 young children are taken to emergency rooms in the United States every day because they got into medicines that were within reach.

## What helps

- Choose a place that children can neither reach nor see.
- Put medicines away after every use, not only at the end of the day.
- Treat vitamins and gummies like any other medicine.
- Do not rely on safety caps. Some children can open them.
- Ask visitors to keep bags with medicines out of reach.

If a child may have swallowed a medicine, contact emergency services or a doctor immediately.`,
  },
];
