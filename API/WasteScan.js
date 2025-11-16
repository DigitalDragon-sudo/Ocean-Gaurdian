// JavaScript Example: Reading Entities
// Filterable fields: photo_url, ai_classification, location, scan_date
async function fetchWasteScanEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/WasteScan`, {
        headers: {
            'api_key': '049cef40d3da4a119e41dc7a40dbaec5', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}

// JavaScript Example: Updating an Entity
// Filterable fields: photo_url, ai_classification, location, scan_date
async function updateWasteScanEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/691a13f997c3327bf18e78a9/entities/WasteScan/${entityId}`, {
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