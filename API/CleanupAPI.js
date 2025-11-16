// JavaScript Example: Reading Entities
// Filterable fields: location, date, duration_minutes, waste_collected_kg, plastic_items, metal_items, glass_items, other_items, photo_urls, ai_analysis, points_earned, participants, notes, latitude, longitude
async function fetchCleanupMissionEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/CleanupMission`, {
        headers: {
            'api_key': '049cef40d3da4a119e41dc7a40dbaec5', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}

// JavaScript Example: Updating an Entity
// Filterable fields: location, date, duration_minutes, waste_collected_kg, plastic_items, metal_items, glass_items, other_items, photo_urls, ai_analysis, points_earned, participants, notes, latitude, longitude
async function updateCleanupMissionEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/CleanupMission/${entityId}`, {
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