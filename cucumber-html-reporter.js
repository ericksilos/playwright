import reporter from 'cucumber-html-reporter';

const options = {
  theme: 'bootstrap',
  jsonFile: 'playwright/support/reports/cucumber-report.json',
  output: 'playwright/support/reports/cucumber-html-report.html',
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': 'Local',
    'Browser': 'Chromium',
    'Platform': 'MacOS/Windows',
  },
};

reporter.generate(options);