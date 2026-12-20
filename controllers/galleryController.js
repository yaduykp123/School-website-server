const Gallery = require('../models/Gallery');

exports.getGallery = async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const items = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch gallery images.' });
  }
};

exports.addGalleryImage = async (req, res) => {
  try {
    const { title, category, imageUrl } = req.body;
    const finalUrl = req.file ? `/uploads/${req.file.filename}` : imageUrl;

    if (!title || !finalUrl) {
      return res.status(400).json({ message: 'Title and an image file or URL are required.' });
    }

    const item = await Gallery.create({
      title,
      category: category || 'School',
      imageUrl: finalUrl,
    });

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Could not save gallery image.' });
  }
};

exports.deleteGalleryImage = async (req, res) => {
  try {
    const deleted = await Gallery.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Image not found.' });
    }
    res.json({ message: 'Image deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete image.' });
  }
};
