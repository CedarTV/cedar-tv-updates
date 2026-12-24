// What "Send to Cedar" tells people to do, for each device. Pure logic, no DOM access.
// Steps are plain text; **bold** marks what to press.
export const sendDevices = [["iphone", "iPhone or iPad"], ["mac", "Mac"], ["apple-tv", "Apple TV"], ["android-tv", "Android TV", "Early beta"]];
export const isSendDevice = value => sendDevices.some(([id]) => id === value);

/// The device this page is open on: "iphone" (also iPad), "mac" or "other".
export function currentDevice({ userAgent = "", maxTouchPoints = 0 } = {}) {
  if (/iPhone|iPad|iPod/.test(userAgent)) return "iphone";
  if (/Macintosh/.test(userAgent)) return maxTouchPoints > 1 ? "iphone" : "mac"; // iPadOS calls itself a Mac
  return "other";
}

const review = verb => `Check what will be added, then ${verb} **Add … to Home**. Nothing changes before that.`;

/// How a Home reaches a device. `link` says whether it can travel as a link (only ready-made
/// setups can); a Home with its own rows travels as a file.
/// `action` is the main button: "open" (cedar:// link), "copy" (web link), "download" or null.
/// `scan` shows a QR code, and `typed` shows the link to enter on a TV.
export function sendPlan(device, { here = "other", link = true } = {}) {
  const local = device === here, onPhone = here === "iphone";
  if (link) {
    switch (device) {
      case "iphone": return local
        ? { action: "open", steps: ["Tap **Open in Cedar**.", review("tap")] }
        : { scan: true, steps: ["Scan this code with your iPhone or iPad camera.", "On the page that opens, tap **Open in Cedar**.", review("tap")] };
      case "mac": return local
        ? { action: "open", steps: ["Click **Open in Cedar**.", review("click")] }
        : { action: "copy", steps: ["Copy the link and open it in a browser on your Mac.", "Click **Open in Cedar**.", review("click")] };
      case "apple-tv": return {
        ...(onPhone || here === "mac" ? { action: "open" } : { scan: true }),
        steps: [
          onPhone ? "Tap **Open in Cedar** and add it to the profile your Apple TV uses." : here === "mac" ? "Click **Open in Cedar** and add it to the profile your Apple TV uses." : "Scan this code with your iPhone or iPad, and add it to the profile your Apple TV uses.",
          "With iCloud Sync on for both, it then appears on your Apple TV.",
        ],
        typed: "No iPhone, iPad or Mac? On your Apple TV, open Settings → Profiles, choose your profile, then Import Profile. Enter this link and choose Download File:",
      };
      case "android-tv": return {
        action: "copy",
        steps: [
          "On your TV, open Cedar and choose **Settings → Household & Sync → Devices → Import a File or Link**.",
          "Choose **From a link**, enter the link below, then choose **Download File**.",
          review("choose"),
        ],
        typed: "The link to enter:",
      };
    }
  }
  switch (device) {
    case "iphone": return { action: "download", steps: [
      ...(local ? ["Download the file."] : ["Download the file, then send it to your iPhone or iPad with AirDrop or iCloud Drive."]),
      "Open the file in Cedar. Or in Cedar, choose **Settings → Home Screen & Branches → Import from File**.", review("tap")] };
    case "mac": return { action: "download", steps: ["Download the file.", "Open the file in Cedar. Or in Cedar, choose **Settings → Home Screen & Branches → Import from File**.", review("click")] };
    case "apple-tv": return { action: "download", steps: ["Download the file and open it in Cedar on your iPhone, iPad or Mac.", "Add it to the profile your Apple TV uses.", "With iCloud Sync on for both, it then appears on your Apple TV."] };
    default: return { action: "download", steps: ["Download the file and put it on a USB drive, or in cloud storage your TV can open.", "On your TV, open Cedar and choose **Settings → Household & Sync → Devices → Import a File or Link**.", "Choose **From a file** and pick it.", review("choose")] };
  }
}
