exports.get404 = (req, res) => {
  res.status(404).json({
    error: "404",
    pageTitle: "Page Not Found",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  }); //page not found
};
