module.exports = (req, res, next) => {
  const { username, email, dob } = req.body;

  if (!username || !email || !dob) {
    return res.status(400).json({ error: "All fields required" });
  }

  const date = new Date(dob);
  const year = date.getFullYear();

  if (year < 1900 || year > 2020) {
    return res.status(400).json({
      error: "Date of birth must be between 1900 and 2020"
    });
  }

  next();
};