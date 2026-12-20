const Event = require('../models/Event');

exports.getEvents = async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const events = await Event.find(filter).sort({ date: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch events.' });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, category, date, location, description, imageUrl } = req.body;
    if (!title || !date || !description) {
      return res.status(400).json({ message: 'Title, date, and description are required.' });
    }

    const event = await Event.create({
      title,
      category: category || 'Academic',
      date,
      location: location || 'School Campus',
      description,
      imageUrl: imageUrl || '',
    });

    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: 'Could not add event.' });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    res.json({ message: 'Event deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete event.' });
  }
};
