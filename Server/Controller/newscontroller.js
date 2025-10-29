const News = require('../model/newsmodel');


exports.createNews = async (req, res) => {
  try {
    const { heading, content, writerName } = req.body;

    if (!heading || !content || !writerName) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const newNews = new News({
      heading,
      content,
      writerName,
      image: req.file.filename, 
    });

    await newNews.save();

    res.status(201).json({
      message: 'News created successfully',
      news: newNews,
    });
  } catch (error) {
    console.error('Error creating news:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getAllNews = async (req, res) => {
  try {
    const newsList = await News.find().sort({ createdAt: -1 });
    res.status(200).json(newsList);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }
    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


exports.deleteNews = async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }
    res.status(200).json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
