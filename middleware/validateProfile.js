function validateProfile(req, res, next) {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'A JSON object is required' });
    }

    const requiredFields = ['name', 'email', 'title', 'biography'];
    for (const field of requiredFields) {
        if (typeof body[field] !== 'string' || !body[field].trim()) {
            return res.status(400).json({ error: field + ' is required' });
        }
        body[field] = body[field].trim();
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
        return res.status(400).json({ error: 'Invalid email' });
    }

    if (body.skills !== undefined) {
        if (!Array.isArray(body.skills) || body.skills.some(skill =>
            typeof skill !== 'string' || !skill.trim())) {
            return res.status(400).json({ error: 'skills must be an array of non-empty strings' });
        }
        body.skills = body.skills.map(skill => skill.trim());
    }
    next();
}

module.exports = validateProfile;
