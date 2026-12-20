const News = require('../models/News');

exports.getNews = async (req, res) => {
  try {
    const filter = req.query.type ? { type: req.query.type } : {};
    const news = await News.find(filter).sort({ date: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch news updates.' });
  }
};

exports.createNews = async (req, res) => {
  try {
    const { title, type, date, summary, details } = req.body;
    if (!title || !summary) {
      return res.status(400).json({ message: 'Title and summary are required.' });
    }

    const item = await News.create({
      title,
      type: type || 'News',
      date: date || new Date(),
      summary,
      details: details || '',
    });

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Could not add news item.' });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const deleted = await News.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'News item not found.' });
    }
    res.json({ message: 'News item deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete news item.' });
  }
};
