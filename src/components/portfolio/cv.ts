import { toast } from "sonner";

import { profile } from "@/data/portfolio";

/** Opens the CV when one has been provided; otherwise tells the visitor it is on its way. */
export function downloadCv() {
  if (profile.cvUrl) {
    window.open(profile.cvUrl, "_blank", "noopener");
    return;
  }
  toast("CV not available yet", {
    description: "The document will be downloadable here soon. In the meantime, feel free to get in touch.",
  });
}
