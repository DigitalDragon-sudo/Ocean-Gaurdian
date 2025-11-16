// JavaScript Example: Reading Entities
// Filterable fields: badge_type, earned_date, mission_id
async function fetchAchievementEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/Achievement`, {
        headers: {
            'api_key': '049cef40d3da4a119e41dc7a40dbaec5', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}

// JavaScript Example: Updating an Entity
// Filterable fields: badge_type, earned_date, mission_id
async function updateAchievementEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/Achievement/${entityId}`, {
        method: 'PUT',
        headers: {
            'api_key': '049cef40d3da4a119e41dc7a40dbaec5', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
    });
    const data = await response.json();
    console.log(data);
}