const BASE = "https://www.habbo.com.br/api/public";

export async function fetchUserProfile(name) {
  const res = await fetch(`${BASE}/users?name=${name}`);
  return res.json();
}

export async function fetchUserBadges(uniqueId) {
  const res = await fetch(`${BASE}/users/${uniqueId}/badges`);
  return res.json();
}

export async function fetchUserFriends(uniqueId) {
  const res = await fetch(`${BASE}/users/${uniqueId}/friends`);
  return res.json();
}

export async function fetchUserRooms(uniqueId) {
  const res = await fetch(`${BASE}/users/${uniqueId}/rooms`);
  return res.json();
}

export async function fetchUserGroups(uniqueId) {
  const res = await fetch(`${BASE}/users/${uniqueId}/groups`);
  return res.json();
}

export async function fetchUserAchievements(uniqueId) {
  const res = await fetch(`${BASE}/achievements/${uniqueId}`);
  return res.json();
}

export async function fetchAchievements() {
  const res = await fetch(`${BASE}/achievements`);
  return res.json();
}