export type Challenge = {
  place: string;
  task: string;
  hint: string;
};

export const CHALLENGES: Challenge[] = [
  { place: "Vice City", task: "Find a scene that looks completely different after dark", hint: "Take the same route twice and compare what changes." },
  { place: "Leonida Keys", task: "Find the strangest thing beside the road", hint: "Slow down. The best details are easy to drive past." },
  { place: "Port Gellhorn", task: "Find a place with a story in its signs", hint: "Look at the buildings before the people." },
  { place: "Grassrivers", task: "Find a moment where nature wins", hint: "Watch the water and the roadside." },
  { place: "Ambrosia", task: "Find a vehicle that belongs to this place", hint: "Choose one that tells you something about its owner." },
  { place: "Mount Kalaga", task: "Find a view worth stopping for", hint: "Leave the main road for a while." },
];
