Deno.cron("cleanup-old-data", "0 * * * *", () => {
  // Runs every hour
  console.log("Cleaning up old data...");
});

Deno.cron("daily-report", "0 9 * * *", () => {
  // Runs daily at 9:00 AM
  console.log("Generating daily report...");
});

// import { Planet } from './types.d.ts';

// const apiEndpoint = 'https://api.helldivers2.dev/api/v1/planets';

// let planetsData: Planet[] | null = null;

// const PUSHBULLET_TOKEN = Deno.env.get('PUSHBULLET_TOKEN');

// async function fetchPlanetsData() {
//   await fetch(apiEndpoint, {
//     headers: {
//       'X-Super-Client': 'I can haz megafactory? PLS???',
//       'x-Super-Contact': 'ferm10n on github',
//     }
//   })
//     .then(response => response.json())
//     .then(data => {
//       // Save the data to planets.json
//       Deno.writeTextFileSync('planets.json', JSON.stringify(data, null, 2));
//       console.log('planets.json has been created with the latest data.');
//       planetsData = data;
//     });
// }

// // local only
// if (Deno.env.get('DENO_DEPLOY') === 'true') {
//   // Check every day at 7pm edt (utc)
//   Deno.cron('check-for-megafactory', '0 21 * * *', () => {
//     fetchPlanetsData().then(checkForMegafactory);
//   });
// } else {
//   try {
//     planetsData = JSON.parse(Deno.readTextFileSync('planets.json'));
//     console.log('planets.json loaded successfully.');
//   } catch (error) {
//     console.error('Error loading planets.json:', error);
//   }

//   // if planets.json doesn't exist, fetch it
//   if (planetsData === null) {
//     await fetchPlanetsData();
//   }

//   await checkForMegafactory();
// }

// async function checkForMegafactory() {
//   for (const planet of planetsData!) {
//     console.log(`Inspecting Planet: ${planet.name}`);
//     for (const region of planet.regions) {
//       if (region.name?.match(/mega\s?factor/ui) || region.description?.match(/mega\s?factor/ui)) {
//         console.log(`  Megafactory Region: ${region.name}`, region.description, region.isAvailable, region.availabilityFactor);
//         if (region.isAvailable) {
//           await fetch('https://api.pushbullet.com/v2/pushes', {
//             method: 'POST',
//             headers: {
//               'Access-Token': PUSHBULLET_TOKEN,
//               'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//               type: 'note',
//               title: 'Megafactory Available!',
//               body: `Planet: ${planet.name}, Region: ${region.name}`,
//             }),
//           })
//           return;
//         }
//       }
//     }
//   }

//   console.log('No available megafactory regions found at this time.');
//   await fetch('https://api.pushbullet.com/v2/pushes', {
//     method: 'POST',
//     headers: {
//       'Access-Token': PUSHBULLET_TOKEN,
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({
//       type: 'note',
//       title: 'Megafactory Check Complete',
//       body: 'No available megafactory regions found at this time.',
//     }),
//   });
// }
