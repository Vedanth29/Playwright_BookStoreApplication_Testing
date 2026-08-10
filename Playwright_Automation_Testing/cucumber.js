module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: [
      'support/**/*.js',
      'tests/step-definitions/**/*.js'
    ],
    format: [
      'progress',
      'html:playwright-report/cucumber-report.html'
    ],
    publishQuiet: true
  }
};
