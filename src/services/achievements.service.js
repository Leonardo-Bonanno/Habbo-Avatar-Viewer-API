import habboRepository from "../repositories/habbo.repository.js";

export function countAchievementLevels(achievements = []) {
  return achievements.reduce((sum, a) => sum + Number(a.level || 0), 0);
}

export async function processAchievements(achievements = []) {

    const achievementsList = await habboRepository.getAchievements();

    const mappedAchievements = mapUserAchievements(
        achievementsList,
        achievements
    );

    const groupedAchievements = {
        enabled: {},
        archived: [],
        disabled: [],
    };

    for (const item of mappedAchievements) {
        const state = item.state?.toUpperCase();

        if (state === "ENABLED" || state === "OFF_SEASON") {
            const category = item.category ?? "uncategorized";

            if (!groupedAchievements.enabled[category]) {
                groupedAchievements.enabled[category] = [];
            }

            groupedAchievements.enabled[category].push(item);

        } else if (state === "ARCHIVED") {
            groupedAchievements.archived.push(item);

        } else {
            groupedAchievements.disabled.push(item);
        }
    }

    const levels = countAchievementLevels(achievements);

    return {
        achievements: groupedAchievements,
        levels,
    };
}

export function mapUserAchievements(achievementsList, userAchievements) {
    const userItems = [
        ...Object.values(userAchievements?.enabled ?? {}).flat(),
        ...(userAchievements?.archived ?? []),
        ...(userAchievements?.disabled ?? [])
    ];

    const userMap = new Map(
        userItems.map(item => [
            item.achievement.id,
            item
        ])
    );

    return achievementsList.map(item => {
        const achievement = item.achievement;

        const userAchievement = userMap.get(achievement.id);

        const currentLevel = userAchievement?.level ?? 0;
        const currentScore = userAchievement?.score ?? 0;

        const levelRequirements = item.levelRequirements ?? [];

        const nextLevel = levelRequirements.find(
            requirement => requirement.level === currentLevel + 1
        );

        return {
            id: achievement.id,
            name: achievement.name,
            category: achievement.category,
            levels: levelRequirements.length,
            nextLevelScore: nextLevel?.requiredScore ?? null,
            state: achievement.state,

            userProgress: {
                unlocked: Boolean(userAchievement),
                currentLevel,
                currentScore
            }
        };
    });
}