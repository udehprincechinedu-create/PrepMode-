const {onCall} = require("firebase-functions/v2/https");

exports.verifySecondAdminCredential = onCall(async (request) => {
  const {username, passkey} = request.data;

  if (username === "prince_u" && passkey === process.env.ADMIN_SECOND_PASSKEY) {
    return {verified: true};
  }

  return {verified: false};
});
