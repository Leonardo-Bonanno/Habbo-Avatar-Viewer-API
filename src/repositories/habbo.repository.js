import * as habboApi from "../integrations/habbo.api.js";

async function getUserProfile(name) {
  return habboApi.fetchUserProfile(name);
}

async function getUserBadges(uniqueId) {
  return habboApi.fetchUserBadges(uniqueId);
}

async function getUserFriends(uniqueId) {
  return habboApi.fetchUserFriends(uniqueId);
}

async function getUserRooms(uniqueId) {
  return habboApi.fetchUserRooms(uniqueId);
}

async function getUserGroups(uniqueId) {
  return habboApi.fetchUserGroups(uniqueId);
}

async function getUserAchievements(uniqueId) {
  return habboApi.fetchUserAchievements(uniqueId);
}

async function getAchievements() {
  return habboApi.fetchAchievements();
}

export default {
  getUserProfile,
  getUserBadges,
  getUserFriends,
  getUserRooms,
  getUserGroups,
  getUserAchievements,
  getAchievements
};
