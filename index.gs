var mobileData = fetchData("mobile");
var desktopData = fetchData("desktop");

function getEndpoint(strategy) {
  const apiBaseUrl = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
  const websiteHomepageUrl = "";
  const apikey = "";

  const apiEndpointUrl =
    apiBaseUrl +
    "?url=" +
    websiteHomepageUrl +
    "&key=" +
    apikey +
    "&strategy=" +
    strategy;
  return apiEndpointUrl;
}

function fetchData(strategy) {
  const pageSpeedEndpointUrl = getEndpoint(strategy);
  const response = UrlFetchApp.fetch(pageSpeedEndpointUrl);
  const json = response.getContentText();
  const parsedJson = JSON.parse(json);

  const lighthouse = parsedJson["lighthouseResult"];
  const originLoadingExperience = parsedJson["originLoadingExperience"];

  const result = {
    overall_performance: originLoadingExperience["overall_category"],
    score: lighthouse["categories"]["performance"]["score"] * 100,
    firstContentfulPaint:
      lighthouse["audits"]["first-contentful-paint"]["displayValue"],
    speedIndex: lighthouse["audits"]["speed-index"]["displayValue"],
    timeToInteractive: lighthouse["audits"]["interactive"]["displayValue"],
    firstMeaningfulPaint:
      lighthouse["audits"]["first-meaningful-paint"]["displayValue"],
  };
  return result;
}

function composeMessage() {
  const message = {
    mobile:
      "Score = " +
      mobileData["score"] +
      "\n\nFirst Contentful Paint = " +
      mobileData["firstContentfulPaint"] +
      "\n\nSpeed Index = " +
      mobileData["speedIndex"] +
      "\n\nTime To Interactive = " +
      mobileData["timeToInteractive"] +
      "\n\nOverall Performance is = " +
      mobileData["overall_performance"] +
      "\n\n",
    desktop:
      "Score = " +
      desktopData["score"] +
      "\n\nFirst Contentful Paint = " +
      desktopData["firstContentfulPaint"] +
      "\n\nSpeed Index = " +
      desktopData["speedIndex"] +
      "\n\nTime To Interactive = " +
      desktopData["timeToInteractive"] +
      "\n\nOverall Performance is = " +
      desktopData["overall_performance"] +
      "\n\n",
  };

  return message;
}

function postMessage() {
  const slackWebhookUrl = "";
  const payload = composeMessage();

  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
  };

  return UrlFetchApp.fetch(slackWebhookUrl, options);
}

function main() {
  postMessage();
  return ContentService.createTextOutput(
    "Website Performance retrieval successfull!"
  );
}
