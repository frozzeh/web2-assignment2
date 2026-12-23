let profiles = [
    {
        id: 1,
        name: 'Zharkyn Akhmetov',
        email: 'zharkyn@example.com',
        title: 'Software Engineering Student',
        biography: 'Learning backend web development.',
        skills: ['JavaScript', 'Node.js']
    }
];
let nextId = 2;

function getAll() {
    return profiles;
}

function getById(id) {
    return profiles.find(profile => profile.id === id);
}

function create({ name, email, title, biography, skills = [] }) {
    const profile = { id: nextId++, name, email, title, biography, skills };
    profiles.push(profile);
    return profile;
}

function update(id, { name, email, title, biography, skills }) {
    const profile = getById(id);
    if (!profile) return null;
    profile.name = name;
    profile.email = email;
    profile.title = title;
    profile.biography = biography;
    if (skills !== undefined) profile.skills = skills;
    return profile;
}

function remove(id) {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) return null;
    return profiles.splice(index, 1)[0];
}

module.exports = { getAll, getById, create, update, remove };
