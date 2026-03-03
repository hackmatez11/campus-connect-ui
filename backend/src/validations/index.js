const authValidation = require('./authValidation');
const studentValidation = require('./studentValidation');
const alumniValidation = require('./alumniValidation');
const adminValidation = require('./adminValidation');

module.exports = {
  ...authValidation,
  ...studentValidation,
  ...alumniValidation,
  ...adminValidation,
};
