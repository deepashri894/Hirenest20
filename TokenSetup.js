
function createApiTokenProperty() {
  const token =
    Utilities.getUuid().replace(/-/g, '') +
    Utilities.getUuid().replace(/-/g, '');

  PropertiesService
    .getScriptProperties()
    .setProperty("API_TOKEN", token);

  Logger.log(
    "fd7870b5cbd042b1be18dbc23b66ec5612a56c75af8e4b4cacc7d4fb24c04f69" + token
  );
}
