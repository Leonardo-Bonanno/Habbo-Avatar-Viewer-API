import habboRepository from "../repositories/habbo.repository.js";
import { processBadges } from "./badges.service.js";
import { processUserAchievements } from "./achievements.service.js";
import { identifyFriends } from "./friends.service.js";
import { identifyRooms, attachGroupBadgeToRooms } from "./rooms.service.js";
import { identifyGroups } from "./groups.service.js";

export async function getFullProfile(nickname) {
  const profile = await habboRepository.getUserProfile(nickname);
  const rawBadges = await habboRepository.getUserBadges(profile.uniqueId);
  const rawAch = await habboRepository.getUserAchievements(profile.uniqueId);
  const rawFriends = await habboRepository.getUserFriends(profile.uniqueId);
  const rawRooms = await habboRepository.getUserRooms(profile.uniqueId);
  const rawGroups = await habboRepository.getUserGroups(profile.uniqueId);

  const badges = await processBadges(profile.uniqueId, rawBadges, nickname);
  const achievements = await processUserAchievements(rawAch);
  const friends = identifyFriends(rawFriends);
  const enrichedRooms = attachGroupBadgeToRooms(rawRooms, rawGroups);

  return {
    profile,
    badges,
    achievements,
    friends,
    rooms: enrichedRooms,
    groups: rawGroups,
  };
}
