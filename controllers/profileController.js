const Profile = require('../models/profileModel');

function getProfiles(req, res) {
    res.status(200).json(Profile.getAll());
}

function getProfile(req, res) {
    const profile = Profile.getById(Number(req.params.id));
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.status(200).json(profile);
}

function createProfile(req, res) {
    const profile = Profile.create(req.body);
    res.status(201).json(profile);
}

function updateProfile(req, res) {
    const profile = Profile.update(Number(req.params.id), req.body);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.status(200).json(profile);
}

function deleteProfile(req, res) {
    const profile = Profile.remove(Number(req.params.id));
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.status(200).json({ message: 'Profile deleted', profile });
}

module.exports = { getProfiles, getProfile, createProfile, updateProfile, deleteProfile };
