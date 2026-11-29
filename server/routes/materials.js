const express = require('express');
const router = express.Router();
const LearningMaterial = require('../models/LearningMaterial');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All Categories') {
      query.category = category;
    }
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [{ title: searchRegex }, { description: searchRegex }];
    }

    const materials = await LearningMaterial.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: materials.length,
      materials,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/upload', protect, upload.single('file'), async (req, res) => {
  try {
    const { title, category, gradeLevel, description, tags, customFileUrl } = req.body;

    let fileUrl = '';
    let fileName = 'resource.pdf';
    let fileSize = '1.5 MB';
    let fileType = 'application/pdf';

    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
      fileName = req.file.originalname;
      fileSize = (req.file.size / (1024 * 1024)).toFixed(2) + ' MB';
      fileType = req.file.mimetype;
    } else if (customFileUrl) {
      fileUrl = customFileUrl;
      fileName = title + '.pdf';
    } else {
      fileUrl = '/uploads/sample_yrc_learning_guide.pdf';
    }

    const newMaterial = new LearningMaterial({
      title: title || 'Study Notes & Practice Problems',
      category: category || 'Mathematics',
      gradeLevel: gradeLevel || 'All Grades',
      description: description || 'Comprehensive explanatory notes prepared by YRC student volunteers.',
      fileUrl,
      fileName,
      fileSize,
      fileType,
      uploadedBy: req.user._id,
      uploaderName: req.user.name || 'YRC Volunteer',
      tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim())) : [],
    });

    await newMaterial.save();

    res.status(201).json({
      success: true,
      message: 'Learning material uploaded successfully!',
      material: newMaterial,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/download', async (req, res) => {
  try {
    const material = await LearningMaterial.findById(req.params.id);
    if (!material) return res.status(404).json({ success: false, message: 'Material not found' });

    material.downloadCount = (material.downloadCount || 0) + 1;
    await material.save();

    res.json({ success: true, downloadCount: material.downloadCount, fileUrl: material.fileUrl });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
