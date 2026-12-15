import habboRepository from "../repositories/habbo.repository.js";

export function countAchievementLevels(achievements = []) {
    return achievements.reduce(
        (sum, a) => sum + Number(a.level || 0),
        0
    );
}

export async function processUserAchievements(achievements = []) {

    const userAchievements = achievements ?? achievements;

    const achievementsList = await habboRepository.getAchievements();

    const mappedAchievements = mapUserAchievements(
        achievementsList,
        userAchievements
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
                groupedAchievements.enabled[category] = {
                    achievements: [],
                    currentLevels: 0,
                    maxLevels: 0
                };
            }

            const categoryGroup = groupedAchievements.enabled[category];

            categoryGroup.achievements.push(item);

            categoryGroup.currentLevels += item.userProgress.currentLevel;
            categoryGroup.maxLevels += item.levels;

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

    const userMap = new Map(
        userAchievements.map(item => [
            String(item.achievement.id),
            item
        ])
    );

    return achievementsList.map(item => {
        const achievement = item.achievement;

        const userAchievement = userMap.get(
            String(achievement.id)
        );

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